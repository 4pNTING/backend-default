import { CategoryType, OrderStatus, TableStatus } from '../enums/enum';

// ─── Public Zone & Table ──────────────────────────────────
export class PublicZoneModel {
    _id: string;
    name: string;
}

export class PublicTableModel {
    _id: string;
    number: string;
    zoneId: string;
    capacity: number;
    status: TableStatus;
    zone?: PublicZoneModel | null;
}

// ─── Public Category, MenuItem & MenuOption ───────────────
export class PublicCategoryModel {
    _id: string;
    name: string;
    type: CategoryType;
    description?: string;
    photo?: string;
}

export class PublicMenuOptionModel {
    _id: string;
    menuItemId: string;
    name: string;
    extraPrice: number;
}

export class PublicMenuItemModel {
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

// ─── Load Public Menu ─────────────────────────────────────
export class LoadPublicMenuRequest {
    qrToken: string;
    tableId?: string;
    categoryId?: string;
    keyword?: string;
    onlyAvailable?: boolean;
}

export class LoadPublicMenuResponse {
    table: PublicTableModel;
    categories: PublicCategoryModel[];
    menuItems: PublicMenuItemModel[];
}

// ─── Public Order Models ──────────────────────────────────
export class PublicOrderItemModel {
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

export class PublicOrderModel {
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

// ─── Create Public Order ──────────────────────────────────
export class PublicOrderItemInputModel {
    menuItemId: string;
    quantity: number;
    optionIds?: string[];
    note?: string;
}

export class CreatePublicOrderRequest {
    qrToken: string;
    tableId?: string;
    note?: string;
    items: PublicOrderItemInputModel[];
}

export class CreatePublicOrderResponse {
    isNewOrder: boolean;
    order: PublicOrderModel;
    addedItems: PublicOrderItemModel[];
}

// ─── Load Public Table Order ──────────────────────────────
export class LoadPublicTableOrderRequest {
    qrToken: string;
    tableId?: string;
}

export class LoadPublicTableOrderResponse {
    table: PublicTableModel;
    order: PublicOrderModel | null;
}
