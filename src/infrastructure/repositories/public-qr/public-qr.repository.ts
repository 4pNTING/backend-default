import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Not, QueryRunner, Repository } from 'typeorm';
import { TableEntity } from '@infrastructure/entities/table.entity';
import { CategoryEntity } from '@infrastructure/entities/category.entity';
import { MenuItemEntity } from '@infrastructure/entities/menu-item.entity';
import { MenuOptionEntity } from '@infrastructure/entities/menu-option.entity';
import { OrderEntity } from '@infrastructure/entities/order.entity';
import { OrderItemEntity } from '@infrastructure/entities/order-item.entity';
import { IPublicQrRepository } from '@domain/repositories/public-qr.repository.interface';
import {
    LoadPublicMenuRequest,
    LoadPublicMenuResponse,
    PublicMenuOptionModel,
    CreatePublicOrderRequest,
    CreatePublicOrderResponse,
    PublicOrderModel,
    PublicOrderItemModel,
    LoadPublicTableOrderRequest,
    LoadPublicTableOrderResponse,
} from '@domain/models/public-qr.model';
import { ActiveStatus, CategoryType, OrderStatus, TableStatus } from '@domain/enums/enum';
import { RedisService } from '../../cache/redis.service';
import { CacheKeys } from '../../cache/cache-keys.constants';

@Injectable()
export class DatabasePublicQrRepository implements IPublicQrRepository {
    constructor(
        @InjectRepository(TableEntity)
        private readonly tableEntity: Repository<TableEntity>,
        @InjectRepository(CategoryEntity)
        private readonly categoryEntity: Repository<CategoryEntity>,
        @InjectRepository(MenuItemEntity)
        private readonly menuItemEntity: Repository<MenuItemEntity>,
        @InjectRepository(MenuOptionEntity)
        private readonly menuOptionEntity: Repository<MenuOptionEntity>,
        @InjectRepository(OrderEntity)
        private readonly orderEntity: Repository<OrderEntity>,
        @InjectRepository(OrderItemEntity)
        private readonly orderItemEntity: Repository<OrderItemEntity>,
        private readonly dataSource: DataSource,
        private readonly redisService: RedisService,
    ) { }

    /**
     * Validate qrToken (and optional tableId) and return active Table + Zone
     */
    async validateTableByQrToken(
        qrToken: string,
        tableId?: string,
        session?: QueryRunner,
    ): Promise<TableEntity> {
        if (!qrToken || !qrToken.trim()) {
            throw new BadRequestException('QR token is required');
        }

        const repo = session ? session.manager.getRepository(TableEntity) : this.tableEntity;
        const table = await repo.findOne({
            where: { qrToken: qrToken.trim(), isActive: ActiveStatus.active },
            relations: ['zone'],
        });

        if (!table) {
            throw new BadRequestException('Invalid or expired QR token');
        }

        if (tableId && table._id !== tableId) {
            throw new BadRequestException('QR token does not match the specified table');
        }

        return table;
    }

    private async generateOrderNumber(session: QueryRunner): Promise<string> {
        const now = new Date();
        const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
        const count = await session.manager.count(OrderEntity, { withDeleted: true });
        let seqNum = count + 1;
        let candidate = `ORD-${datePart}-${String(seqNum).padStart(4, '0')}`;

        // Guard against unique collision under concurrent requests
        while (await session.manager.findOne(OrderEntity, { where: { orderNumber: candidate }, withDeleted: true })) {
            seqNum += 1;
            candidate = `ORD-${datePart}-${String(seqNum).padStart(4, '0')}`;
        }

        return candidate;
    }

    private mapOrderItem(item: OrderItemEntity): PublicOrderItemModel {
        return {
            _id: item._id,
            orderId: item.orderId,
            menuItemId: item.menuItemId,
            categoryId: item.categoryId ?? null,
            itemType: item.itemType ?? CategoryType.food,
            menuItemName: item.menuItemName,
            quantity: Number(item.quantity),
            unitPrice: Number(item.unitPrice),
            totalPrice: Number(item.totalPrice),
            status: item.status ?? OrderStatus.pending,
            note: item.note,
            createdAt: item.createdAt,
        };
    }

    private mapOrder(order: OrderEntity): PublicOrderModel {
        const sortedItems = (order.items || [])
            .slice()
            .sort((a, b) => {
                const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                return tA - tB;
            })
            .map((i) => this.mapOrderItem(i));

        return {
            _id: order._id,
            orderNumber: order.orderNumber,
            tableId: order.tableId,
            source: order.source || 'POS',
            status: order.status,
            note: order.note,
            subTotal: Number(order.subTotal),
            discount: Number(order.discount),
            total: Number(order.total),
            items: sortedItems,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt,
        };
    }

    async loadPublicMenu(params: LoadPublicMenuRequest): Promise<LoadPublicMenuResponse> {
        // 1. Verify QR token & load Table + Zone
        const table = await this.validateTableByQrToken(params.qrToken, params.tableId);

        // 2. Load active categories & menu items in parallel
        const menuQb = this.menuItemEntity
            .createQueryBuilder('menu')
            .where('menu.isActive = :isActive', { isActive: ActiveStatus.active });

        if (params.onlyAvailable) {
            menuQb.andWhere('menu.isAvailable = :isAvailable', { isAvailable: true });
        }

        if (params.categoryId) {
            menuQb.andWhere('menu.categoryId = :categoryId', { categoryId: params.categoryId });
        }

        if (params.keyword && params.keyword.trim()) {
            menuQb.andWhere(
                '(LOWER(menu.name) LIKE LOWER(:keyword) OR LOWER(menu.description) LIKE LOWER(:keyword))',
                { keyword: `%${params.keyword.trim()}%` },
            );
        }

        menuQb.orderBy('menu.name', 'ASC');

        const [categories, menuItems] = await Promise.all([
            this.categoryEntity.find({
                where: { isActive: ActiveStatus.active },
                order: { name: 'ASC' },
            }),
            menuQb.getMany(),
        ]);

        // 3. Load active menu options for all returned menu items in 1 query (avoid N+1)
        const menuItemIds = menuItems.map((m) => m._id);
        const optionsByMenuItem = new Map<string, PublicMenuOptionModel[]>();

        if (menuItemIds.length > 0) {
            const options = await this.menuOptionEntity.find({
                where: {
                    menuItemId: In(menuItemIds),
                    isActive: ActiveStatus.active,
                },
                order: { extraPrice: 'ASC', name: 'ASC' },
            });

            for (const opt of options) {
                const list = optionsByMenuItem.get(opt.menuItemId) || [];
                list.push({
                    _id: opt._id,
                    menuItemId: opt.menuItemId,
                    name: opt.name,
                    extraPrice: Number(opt.extraPrice),
                });
                optionsByMenuItem.set(opt.menuItemId, list);
            }
        }

        const categoryTypeMap = new Map<string, CategoryType>(
            categories.map((c) => [c._id, c.type ?? CategoryType.food]),
        );

        return {
            table: {
                _id: table._id,
                number: table.number,
                zoneId: table.zoneId,
                capacity: table.capacity,
                status: table.status,
                zone: table.zone
                    ? {
                        _id: table.zone._id,
                        name: table.zone.name,
                    }
                    : null,
            },
            categories: categories.map((c) => ({
                _id: c._id,
                name: c.name,
                type: c.type ?? CategoryType.food,
                description: c.description,
                photo: c.photo,
            })),
            menuItems: menuItems.map((m) => ({
                _id: m._id,
                name: m.name,
                description: m.description,
                photo: m.photo,
                price: Number(m.price),
                categoryId: m.categoryId,
                categoryType: categoryTypeMap.get(m.categoryId) ?? CategoryType.food,
                isAvailable: m.isAvailable ?? true,
                options: optionsByMenuItem.get(m._id) || [],
            })),
        };
    }

    async createPublicOrder(params: CreatePublicOrderRequest): Promise<CreatePublicOrderResponse> {
        if (!params.items || params.items.length === 0) {
            throw new BadRequestException('At least one menu item is required');
        }

        const session = this.dataSource.createQueryRunner();
        await session.connect();
        await session.startTransaction();

        try {
            // 1. Validate QR Token & Table inside transaction
            const table = await this.validateTableByQrToken(params.qrToken, params.tableId, session);

            // 2. Load & validate all requested MenuItems (with category) and MenuOptions (server-side pricing!)
            const uniqueMenuItemIds = Array.from(new Set(params.items.map((i) => i.menuItemId)));
            const menuItems = await session.manager.find(MenuItemEntity, {
                where: {
                    _id: In(uniqueMenuItemIds),
                    isActive: ActiveStatus.active,
                },
                relations: ['category'],
            });
            const menuMap = new Map<string, MenuItemEntity>(menuItems.map((m) => [m._id, m]));

            const allOptionIds = Array.from(
                new Set(params.items.flatMap((i) => i.optionIds || [])),
            );
            const optionMap = new Map<string, MenuOptionEntity>();
            if (allOptionIds.length > 0) {
                const options = await session.manager.find(MenuOptionEntity, {
                    where: {
                        _id: In(allOptionIds),
                        isActive: ActiveStatus.active,
                    },
                });
                for (const opt of options) {
                    optionMap.set(opt._id, opt);
                }
            }

            // Prepare validated items with server-calculated prices
            const preparedItems: Array<{
                menuItemId: string;
                categoryId: string | null;
                itemType: CategoryType;
                menuItemName: string;
                quantity: number;
                unitPrice: number;
                totalPrice: number;
                note?: string;
            }> = [];

            let addedSubTotal = 0;

            for (const reqItem of params.items) {
                if (!reqItem.quantity || reqItem.quantity < 1) {
                    throw new BadRequestException('Item quantity must be at least 1');
                }

                const menuItem = menuMap.get(reqItem.menuItemId);
                if (!menuItem) {
                    throw new BadRequestException(`Menu item not found or inactive: ${reqItem.menuItemId}`);
                }
                if (menuItem.isAvailable === false) {
                    throw new BadRequestException(`Menu item "${menuItem.name}" is currently out of stock`);
                }

                let optionsExtraPrice = 0;
                const optionNames: string[] = [];

                if (reqItem.optionIds && reqItem.optionIds.length > 0) {
                    const uniqueOptIds = Array.from(new Set(reqItem.optionIds));
                    for (const optId of uniqueOptIds) {
                        const opt = optionMap.get(optId);
                        if (!opt || opt.menuItemId !== menuItem._id) {
                            throw new BadRequestException(`Invalid menu option (${optId}) for "${menuItem.name}"`);
                        }
                        optionsExtraPrice += Number(opt.extraPrice);
                        optionNames.push(opt.name);
                    }
                }

                const unitPrice = Number(menuItem.price) + optionsExtraPrice;
                const totalPrice = unitPrice * reqItem.quantity;
                const snapshotName = optionNames.length > 0
                    ? `${menuItem.name} (${optionNames.join(', ')})`
                    : menuItem.name;

                addedSubTotal += totalPrice;
                preparedItems.push({
                    menuItemId: menuItem._id,
                    categoryId: menuItem.categoryId ?? null,
                    itemType: menuItem.category?.type ?? CategoryType.food,
                    menuItemName: snapshotName,
                    quantity: reqItem.quantity,
                    unitPrice,
                    totalPrice,
                    note: reqItem.note,
                });
            }

            // 3. Check if table already has an active (unpaid & non-cancelled) order
            const existingOrder = await session.manager.findOne(OrderEntity, {
                where: {
                    tableId: table._id,
                    status: Not(In([OrderStatus.paid, OrderStatus.cancelled])),
                },
                order: { createdAt: 'DESC' },
            });

            let targetOrderId: string;
            let isNewOrder = false;

            if (!existingOrder) {
                // Create a brand new Order for this table
                isNewOrder = true;
                const orderNumber = await this.generateOrderNumber(session);
                const newOrder = session.manager.create(OrderEntity, {
                    orderNumber,
                    tableId: table._id,
                    staffId: null,
                    source: 'QR',
                    status: OrderStatus.pending,
                    note: params.note,
                    subTotal: addedSubTotal,
                    discount: 0,
                    total: addedSubTotal,
                });
                const savedOrder = await session.manager.save(OrderEntity, newOrder);
                targetOrderId = savedOrder._id;

                // Mark table as occupied if currently available or reserved
                if (table.status === TableStatus.available || table.status === TableStatus.reserved) {
                    await session.manager.update(TableEntity, { _id: table._id }, {
                        status: TableStatus.occupied,
                    });
                }
            } else {
                // Append items into existing active bill
                targetOrderId = existingOrder._id;
                const newSubTotal = Number(existingOrder.subTotal) + addedSubTotal;
                const newTotal = Math.max(0, newSubTotal - Number(existingOrder.discount));

                const updateOrderData: Partial<OrderEntity> = {
                    subTotal: newSubTotal,
                    total: newTotal,
                };

                // If previous round was already served, move back to pending so POS/KDS notices new dishes
                if (existingOrder.status === OrderStatus.served) {
                    updateOrderData.status = OrderStatus.pending;
                }

                if (params.note && params.note.trim()) {
                    updateOrderData.note = existingOrder.note
                        ? `${existingOrder.note} | ${params.note.trim()}`
                        : params.note.trim();
                }

                await session.manager.update(OrderEntity, { _id: existingOrder._id }, updateOrderData);
            }

            // 4. Insert all OrderItems with status = pending + categoryId/itemType snapshot
            const orderItemEntities = preparedItems.map((p) =>
                session.manager.create(OrderItemEntity, {
                    orderId: targetOrderId,
                    menuItemId: p.menuItemId,
                    categoryId: p.categoryId,
                    itemType: p.itemType,
                    menuItemName: p.menuItemName,
                    quantity: p.quantity,
                    unitPrice: p.unitPrice,
                    totalPrice: p.totalPrice,
                    status: OrderStatus.pending,
                    note: p.note,
                }),
            );
            const savedAddedItems = await session.manager.save(OrderItemEntity, orderItemEntities);

            // 5. Load full updated Order with all items
            const fullOrder = await session.manager.findOne(OrderEntity, {
                where: { _id: targetOrderId },
                relations: ['items'],
            });

            await session.commitTransaction();

            // 6. Invalidate Redis caches so POS & KDS reflect the new QR order immediately
            await this.redisService.del(CacheKeys.ORDER_BY_ID(targetOrderId));
            await this.redisService.del(CacheKeys.ORDER_BY_TABLE(table._id));
            await this.redisService.del(CacheKeys.ORDER_LIST);
            await this.redisService.delByPattern(CacheKeys.ORDER_LIST_PATTERN);

            await this.redisService.del(CacheKeys.TABLE_BY_ID(table._id));
            await this.redisService.del(CacheKeys.TABLE_LIST);
            await this.redisService.delByPattern(CacheKeys.TABLE_LIST_PATTERN);
            if (table.zoneId) {
                await this.redisService.del(CacheKeys.TABLE_BY_ZONE(table.zoneId));
            }
            if (table.qrToken) {
                await this.redisService.del(CacheKeys.TABLE_BY_QR_TOKEN(table.qrToken));
            }

            return {
                isNewOrder,
                order: this.mapOrder(fullOrder!),
                addedItems: savedAddedItems.map((i) => this.mapOrderItem(i)),
            };
        } catch (error) {
            await session.rollbackTransaction();
            throw error;
        } finally {
            await session.release();
        }
    }

    async loadPublicTableOrder(params: LoadPublicTableOrderRequest): Promise<LoadPublicTableOrderResponse> {
        // 1. Verify QR token & load active Table + Zone
        const table = await this.validateTableByQrToken(params.qrToken, params.tableId);

        // 2. Find current active (unpaid & non-cancelled) order on this table
        const activeOrder = await this.orderEntity.findOne({
            where: {
                tableId: table._id,
                status: Not(In([OrderStatus.paid, OrderStatus.cancelled])),
            },
            relations: ['items'],
            order: { createdAt: 'DESC' },
        });

        return {
            table: {
                _id: table._id,
                number: table.number,
                zoneId: table.zoneId,
                capacity: table.capacity,
                status: table.status,
                zone: table.zone
                    ? {
                        _id: table.zone._id,
                        name: table.zone.name,
                    }
                    : null,
            },
            order: activeOrder ? this.mapOrder(activeOrder) : null,
        };
    }
}
