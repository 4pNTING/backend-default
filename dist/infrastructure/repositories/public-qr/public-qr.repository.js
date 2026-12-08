"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabasePublicQrRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const table_entity_1 = require("../../entities/table.entity.js");
const category_entity_1 = require("../../entities/category.entity.js");
const menu_item_entity_1 = require("../../entities/menu-item.entity.js");
const menu_option_entity_1 = require("../../entities/menu-option.entity.js");
const order_entity_1 = require("../../entities/order.entity.js");
const order_item_entity_1 = require("../../entities/order-item.entity.js");
const enum_1 = require("../../../domain/enums/enum.js");
const redis_service_1 = require("../../cache/redis.service");
const cache_keys_constants_1 = require("../../cache/cache-keys.constants");
let DatabasePublicQrRepository = class DatabasePublicQrRepository {
    constructor(tableEntity, categoryEntity, menuItemEntity, menuOptionEntity, orderEntity, orderItemEntity, dataSource, redisService) {
        this.tableEntity = tableEntity;
        this.categoryEntity = categoryEntity;
        this.menuItemEntity = menuItemEntity;
        this.menuOptionEntity = menuOptionEntity;
        this.orderEntity = orderEntity;
        this.orderItemEntity = orderItemEntity;
        this.dataSource = dataSource;
        this.redisService = redisService;
    }
    async validateTableByQrToken(qrToken, tableId, session) {
        if (!qrToken || !qrToken.trim()) {
            throw new common_1.BadRequestException('QR token is required');
        }
        const repo = session ? session.manager.getRepository(table_entity_1.TableEntity) : this.tableEntity;
        const table = await repo.findOne({
            where: { qrToken: qrToken.trim(), isActive: enum_1.ActiveStatus.active },
            relations: ['zone'],
        });
        if (!table) {
            throw new common_1.BadRequestException('Invalid or expired QR token');
        }
        if (tableId && table._id !== tableId) {
            throw new common_1.BadRequestException('QR token does not match the specified table');
        }
        return table;
    }
    async generateOrderNumber(session) {
        const now = new Date();
        const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
        const count = await session.manager.count(order_entity_1.OrderEntity, { withDeleted: true });
        let seqNum = count + 1;
        let candidate = `ORD-${datePart}-${String(seqNum).padStart(4, '0')}`;
        while (await session.manager.findOne(order_entity_1.OrderEntity, { where: { orderNumber: candidate }, withDeleted: true })) {
            seqNum += 1;
            candidate = `ORD-${datePart}-${String(seqNum).padStart(4, '0')}`;
        }
        return candidate;
    }
    mapOrderItem(item) {
        return {
            _id: item._id,
            orderId: item.orderId,
            menuItemId: item.menuItemId,
            categoryId: item.categoryId ?? null,
            itemType: item.itemType ?? enum_1.CategoryType.food,
            menuItemName: item.menuItemName,
            quantity: Number(item.quantity),
            unitPrice: Number(item.unitPrice),
            totalPrice: Number(item.totalPrice),
            status: item.status ?? enum_1.OrderStatus.pending,
            note: item.note,
            createdAt: item.createdAt,
        };
    }
    mapOrder(order) {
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
    async loadPublicMenu(params) {
        const table = await this.validateTableByQrToken(params.qrToken, params.tableId);
        const menuQb = this.menuItemEntity
            .createQueryBuilder('menu')
            .where('menu.isActive = :isActive', { isActive: enum_1.ActiveStatus.active });
        if (params.onlyAvailable) {
            menuQb.andWhere('menu.isAvailable = :isAvailable', { isAvailable: true });
        }
        if (params.categoryId) {
            menuQb.andWhere('menu.categoryId = :categoryId', { categoryId: params.categoryId });
        }
        if (params.keyword && params.keyword.trim()) {
            menuQb.andWhere('(LOWER(menu.name) LIKE LOWER(:keyword) OR LOWER(menu.description) LIKE LOWER(:keyword))', { keyword: `%${params.keyword.trim()}%` });
        }
        menuQb.orderBy('menu.name', 'ASC');
        const [categories, menuItems] = await Promise.all([
            this.categoryEntity.find({
                where: { isActive: enum_1.ActiveStatus.active },
                order: { name: 'ASC' },
            }),
            menuQb.getMany(),
        ]);
        const menuItemIds = menuItems.map((m) => m._id);
        const optionsByMenuItem = new Map();
        if (menuItemIds.length > 0) {
            const options = await this.menuOptionEntity.find({
                where: {
                    menuItemId: (0, typeorm_2.In)(menuItemIds),
                    isActive: enum_1.ActiveStatus.active,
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
        const categoryTypeMap = new Map(categories.map((c) => [c._id, c.type ?? enum_1.CategoryType.food]));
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
                type: c.type ?? enum_1.CategoryType.food,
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
                categoryType: categoryTypeMap.get(m.categoryId) ?? enum_1.CategoryType.food,
                isAvailable: m.isAvailable ?? true,
                options: optionsByMenuItem.get(m._id) || [],
            })),
        };
    }
    async createPublicOrder(params) {
        if (!params.items || params.items.length === 0) {
            throw new common_1.BadRequestException('At least one menu item is required');
        }
        const session = this.dataSource.createQueryRunner();
        await session.connect();
        await session.startTransaction();
        try {
            const table = await this.validateTableByQrToken(params.qrToken, params.tableId, session);
            const uniqueMenuItemIds = Array.from(new Set(params.items.map((i) => i.menuItemId)));
            const menuItems = await session.manager.find(menu_item_entity_1.MenuItemEntity, {
                where: {
                    _id: (0, typeorm_2.In)(uniqueMenuItemIds),
                    isActive: enum_1.ActiveStatus.active,
                },
                relations: ['category'],
            });
            const menuMap = new Map(menuItems.map((m) => [m._id, m]));
            const allOptionIds = Array.from(new Set(params.items.flatMap((i) => i.optionIds || [])));
            const optionMap = new Map();
            if (allOptionIds.length > 0) {
                const options = await session.manager.find(menu_option_entity_1.MenuOptionEntity, {
                    where: {
                        _id: (0, typeorm_2.In)(allOptionIds),
                        isActive: enum_1.ActiveStatus.active,
                    },
                });
                for (const opt of options) {
                    optionMap.set(opt._id, opt);
                }
            }
            const preparedItems = [];
            let addedSubTotal = 0;
            for (const reqItem of params.items) {
                if (!reqItem.quantity || reqItem.quantity < 1) {
                    throw new common_1.BadRequestException('Item quantity must be at least 1');
                }
                const menuItem = menuMap.get(reqItem.menuItemId);
                if (!menuItem) {
                    throw new common_1.BadRequestException(`Menu item not found or inactive: ${reqItem.menuItemId}`);
                }
                if (menuItem.isAvailable === false) {
                    throw new common_1.BadRequestException(`Menu item "${menuItem.name}" is currently out of stock`);
                }
                let optionsExtraPrice = 0;
                const optionNames = [];
                if (reqItem.optionIds && reqItem.optionIds.length > 0) {
                    const uniqueOptIds = Array.from(new Set(reqItem.optionIds));
                    for (const optId of uniqueOptIds) {
                        const opt = optionMap.get(optId);
                        if (!opt || opt.menuItemId !== menuItem._id) {
                            throw new common_1.BadRequestException(`Invalid menu option (${optId}) for "${menuItem.name}"`);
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
                    itemType: menuItem.category?.type ?? enum_1.CategoryType.food,
                    menuItemName: snapshotName,
                    quantity: reqItem.quantity,
                    unitPrice,
                    totalPrice,
                    note: reqItem.note,
                });
            }
            const existingOrder = await session.manager.findOne(order_entity_1.OrderEntity, {
                where: {
                    tableId: table._id,
                    status: (0, typeorm_2.Not)((0, typeorm_2.In)([enum_1.OrderStatus.paid, enum_1.OrderStatus.cancelled])),
                },
                order: { createdAt: 'DESC' },
            });
            let targetOrderId;
            let isNewOrder = false;
            if (!existingOrder) {
                isNewOrder = true;
                const orderNumber = await this.generateOrderNumber(session);
                const newOrder = session.manager.create(order_entity_1.OrderEntity, {
                    orderNumber,
                    tableId: table._id,
                    staffId: null,
                    source: 'QR',
                    status: enum_1.OrderStatus.pending,
                    note: params.note,
                    subTotal: addedSubTotal,
                    discount: 0,
                    total: addedSubTotal,
                });
                const savedOrder = await session.manager.save(order_entity_1.OrderEntity, newOrder);
                targetOrderId = savedOrder._id;
                if (table.status === enum_1.TableStatus.available || table.status === enum_1.TableStatus.reserved) {
                    await session.manager.update(table_entity_1.TableEntity, { _id: table._id }, {
                        status: enum_1.TableStatus.occupied,
                    });
                }
            }
            else {
                targetOrderId = existingOrder._id;
                const newSubTotal = Number(existingOrder.subTotal) + addedSubTotal;
                const newTotal = Math.max(0, newSubTotal - Number(existingOrder.discount));
                const updateOrderData = {
                    subTotal: newSubTotal,
                    total: newTotal,
                };
                if (existingOrder.status === enum_1.OrderStatus.served) {
                    updateOrderData.status = enum_1.OrderStatus.pending;
                }
                if (params.note && params.note.trim()) {
                    updateOrderData.note = existingOrder.note
                        ? `${existingOrder.note} | ${params.note.trim()}`
                        : params.note.trim();
                }
                await session.manager.update(order_entity_1.OrderEntity, { _id: existingOrder._id }, updateOrderData);
            }
            const orderItemEntities = preparedItems.map((p) => session.manager.create(order_item_entity_1.OrderItemEntity, {
                orderId: targetOrderId,
                menuItemId: p.menuItemId,
                categoryId: p.categoryId,
                itemType: p.itemType,
                menuItemName: p.menuItemName,
                quantity: p.quantity,
                unitPrice: p.unitPrice,
                totalPrice: p.totalPrice,
                status: enum_1.OrderStatus.pending,
                note: p.note,
            }));
            const savedAddedItems = await session.manager.save(order_item_entity_1.OrderItemEntity, orderItemEntities);
            const fullOrder = await session.manager.findOne(order_entity_1.OrderEntity, {
                where: { _id: targetOrderId },
                relations: ['items'],
            });
            await session.commitTransaction();
            await this.redisService.del(cache_keys_constants_1.CacheKeys.ORDER_BY_ID(targetOrderId));
            await this.redisService.del(cache_keys_constants_1.CacheKeys.ORDER_BY_TABLE(table._id));
            await this.redisService.del(cache_keys_constants_1.CacheKeys.ORDER_LIST);
            await this.redisService.delByPattern(cache_keys_constants_1.CacheKeys.ORDER_LIST_PATTERN);
            await this.redisService.del(cache_keys_constants_1.CacheKeys.TABLE_BY_ID(table._id));
            await this.redisService.del(cache_keys_constants_1.CacheKeys.TABLE_LIST);
            await this.redisService.delByPattern(cache_keys_constants_1.CacheKeys.TABLE_LIST_PATTERN);
            if (table.zoneId) {
                await this.redisService.del(cache_keys_constants_1.CacheKeys.TABLE_BY_ZONE(table.zoneId));
            }
            if (table.qrToken) {
                await this.redisService.del(cache_keys_constants_1.CacheKeys.TABLE_BY_QR_TOKEN(table.qrToken));
            }
            return {
                isNewOrder,
                order: this.mapOrder(fullOrder),
                addedItems: savedAddedItems.map((i) => this.mapOrderItem(i)),
            };
        }
        catch (error) {
            await session.rollbackTransaction();
            throw error;
        }
        finally {
            await session.release();
        }
    }
    async loadPublicTableOrder(params) {
        const table = await this.validateTableByQrToken(params.qrToken, params.tableId);
        const activeOrder = await this.orderEntity.findOne({
            where: {
                tableId: table._id,
                status: (0, typeorm_2.Not)((0, typeorm_2.In)([enum_1.OrderStatus.paid, enum_1.OrderStatus.cancelled])),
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
};
exports.DatabasePublicQrRepository = DatabasePublicQrRepository;
exports.DatabasePublicQrRepository = DatabasePublicQrRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(table_entity_1.TableEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(category_entity_1.CategoryEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItemEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(menu_option_entity_1.MenuOptionEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(order_entity_1.OrderEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItemEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource,
        redis_service_1.RedisService])
], DatabasePublicQrRepository);
//# sourceMappingURL=public-qr.repository.js.map