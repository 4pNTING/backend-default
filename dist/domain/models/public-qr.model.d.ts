import { CategoryType, OrderStatus, TableStatus } from '../enums/enum';
export declare class PublicZoneModel {
    _id: string;
    name: string;
}
export declare class PublicTableModel {
    _id: string;
    number: string;
    zoneId: string;
    capacity: number;
    status: TableStatus;
    zone?: PublicZoneModel | null;
}
export declare class PublicCategoryModel {
    _id: string;
    name: string;
    type: CategoryType;
    description?: string;
    photo?: string;
}
export declare class PublicMenuOptionModel {
    _id: string;
    menuItemId: string;
    name: string;
    extraPrice: number;
}
export declare class PublicMenuItemModel {
    _id: string;
    name: string;
    description?: string;
    photo?: string;
    price: number;
    categoryId: string;
    categoryType: CategoryType;
    isAvailable: boolean;
    options: PublicMenuOptionModel[];
}
export declare class LoadPublicMenuRequest {
    qrToken: string;
    tableId?: string;
    categoryId?: string;
    keyword?: string;
    onlyAvailable?: boolean;
}
export declare class LoadPublicMenuResponse {
    table: PublicTableModel;
    categories: PublicCategoryModel[];
    menuItems: PublicMenuItemModel[];
}
export declare class PublicOrderItemModel {
    _id: string;
    orderId: string;
    menuItemId: string;
    categoryId?: string | null;
    itemType: CategoryType;
    menuItemName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    status: OrderStatus;
    note?: string;
    createdAt?: Date;
}
export declare class PublicOrderModel {
    _id: string;
    orderNumber: string;
    tableId: string;
    source: string;
    status: OrderStatus;
    note?: string;
    subTotal: number;
    discount: number;
    total: number;
    items: PublicOrderItemModel[];
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class PublicOrderItemInputModel {
    menuItemId: string;
    quantity: number;
    optionIds?: string[];
    note?: string;
}
export declare class CreatePublicOrderRequest {
    qrToken: string;
    tableId?: string;
    note?: string;
    items: PublicOrderItemInputModel[];
}
export declare class CreatePublicOrderResponse {
    isNewOrder: boolean;
    order: PublicOrderModel;
    addedItems: PublicOrderItemModel[];
}
export declare class LoadPublicTableOrderRequest {
    qrToken: string;
    tableId?: string;
}
export declare class LoadPublicTableOrderResponse {
    table: PublicTableModel;
    order: PublicOrderModel | null;
}
