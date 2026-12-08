import { DataSource, QueryRunner, Repository } from 'typeorm';
import { TableEntity } from '../../entities/table.entity.js';
import { CategoryEntity } from '../../entities/category.entity.js';
import { MenuItemEntity } from '../../entities/menu-item.entity.js';
import { MenuOptionEntity } from '../../entities/menu-option.entity.js';
import { OrderEntity } from '../../entities/order.entity.js';
import { OrderItemEntity } from '../../entities/order-item.entity.js';
import { IPublicQrRepository } from '../../../domain/repositories/public-qr.repository.interface.js';
import { LoadPublicMenuRequest, LoadPublicMenuResponse, CreatePublicOrderRequest, CreatePublicOrderResponse, LoadPublicTableOrderRequest, LoadPublicTableOrderResponse } from '../../../domain/models/public-qr.model.js';
import { RedisService } from '../../cache/redis.service';
export declare class DatabasePublicQrRepository implements IPublicQrRepository {
    private readonly tableEntity;
    private readonly categoryEntity;
    private readonly menuItemEntity;
    private readonly menuOptionEntity;
    private readonly orderEntity;
    private readonly orderItemEntity;
    private readonly dataSource;
    private readonly redisService;
    constructor(tableEntity: Repository<TableEntity>, categoryEntity: Repository<CategoryEntity>, menuItemEntity: Repository<MenuItemEntity>, menuOptionEntity: Repository<MenuOptionEntity>, orderEntity: Repository<OrderEntity>, orderItemEntity: Repository<OrderItemEntity>, dataSource: DataSource, redisService: RedisService);
    validateTableByQrToken(qrToken: string, tableId?: string, session?: QueryRunner): Promise<TableEntity>;
    private generateOrderNumber;
    private mapOrderItem;
    private mapOrder;
    loadPublicMenu(params: LoadPublicMenuRequest): Promise<LoadPublicMenuResponse>;
    createPublicOrder(params: CreatePublicOrderRequest): Promise<CreatePublicOrderResponse>;
    loadPublicTableOrder(params: LoadPublicTableOrderRequest): Promise<LoadPublicTableOrderResponse>;
}
