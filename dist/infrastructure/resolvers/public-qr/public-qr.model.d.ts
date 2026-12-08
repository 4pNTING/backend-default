import { CategoryType, OrderStatus, TableStatus } from '../../../domain/enums/enum';
export declare class PublicZone {
    _id: string;
    name: string;
}
export declare class PublicTable {
    _id: string;
    number: string;
    zoneId: string;
    capacity: number;
    status: TableStatus;
    zone?: PublicZone;
}
export declare class PublicCategory {
    _id: string;
    name: string;
    type: CategoryType;
    description?: string;
    photo?: string;
}
export declare class PublicMenuOption {
    _id: string;
    menuItemId: string;
    name: string;
    extraPrice: number;
}
export declare class PublicMenuItem {
    _id: string;
    name: string;
    description?: string;
    photo?: string;
    price: number;
    categoryId: string;
    categoryType: CategoryType;
    isAvailable: boolean;
    options: PublicMenuOption[];
}
export declare class LoadPublicMenuResponse {
    table: PublicTable;
    categories: PublicCategory[];
    menuItems: PublicMenuItem[];
}
export declare class LoadPublicMenuDto {
    qrToken: string;
    tableId?: string;
    categoryId?: string;
    keyword?: string;
    onlyAvailable?: boolean;
}
export declare class PublicOrderItem {
    _id: string;
    orderId: string;
    menuItemId: string;
    categoryId?: string;
    itemType: CategoryType;
    menuItemName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    status: OrderStatus;
    note?: string;
    createdAt?: Date;
}
export declare class PublicOrder {
    _id: string;
    orderNumber: string;
    tableId: string;
    source: string;
    status: OrderStatus;
    note?: string;
    subTotal: number;
    discount: number;
    total: number;
    items: PublicOrderItem[];
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class CreatePublicOrderResponse {
    isNewOrder: boolean;
    order: PublicOrder;
    addedItems: PublicOrderItem[];
}
export declare class PublicOrderItemInput {
    menuItemId: string;
    quantity: number;
    optionIds?: string[];
    note?: string;
}
export declare class CreatePublicOrderDto {
    qrToken: string;
    tableId?: string;
    note?: string;
    items: PublicOrderItemInput[];
}
export declare class LoadPublicTableOrderDto {
    qrToken: string;
    tableId?: string;
}
export declare class LoadPublicTableOrderResponse {
    table: PublicTable;
    order?: PublicOrder;
}
