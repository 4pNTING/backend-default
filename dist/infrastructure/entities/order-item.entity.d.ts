import { OrderItemModel } from '../../domain/models/order.model';
import { CategoryType, OrderStatus } from '../../domain/enums/enum';
import { OrderEntity } from './order.entity';
export declare class OrderItemEntity implements OrderItemModel {
    _id: string;
    orderId: string;
    order: OrderEntity;
    menuItemId: string;
    categoryId: string | null;
    itemType: CategoryType;
    menuItemName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    note: string;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
}
