import { ObjectType, Field, InputType, Int, Float } from '@nestjs/graphql';
import {
    IsString, IsNotEmpty, IsOptional, IsBoolean,
    IsInt, Min, IsArray, ArrayMinSize, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CategoryType, OrderStatus, TableStatus } from '../../../domain/enums/enum';

// ─── Object Types ─────────────────────────────────────────
@ObjectType()
export class PublicZone {
    @Field()
    _id: string;

    @Field()
    name: string;
}

@ObjectType()
export class PublicTable {
    @Field()
    _id: string;

    @Field()
    number: string;

    @Field()
    zoneId: string;

    @Field(() => Int)
    capacity: number;

    @Field(() => String)
    status: TableStatus;

    @Field(() => PublicZone, { nullable: true })
    zone?: PublicZone;
}

@ObjectType()
export class PublicCategory {
    @Field()
    _id: string;

    @Field()
    name: string;

    @Field(() => String)
    type: CategoryType;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    photo?: string;
}

@ObjectType()
export class PublicMenuOption {
    @Field()
    _id: string;

    @Field()
    menuItemId: string;

    @Field()
    name: string;

    @Field(() => Float)
    extraPrice: number;
}

@ObjectType()
export class PublicMenuItem {
    @Field()
    _id: string;

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    photo?: string;

    @Field(() => Float)
    price: number;

    @Field()
    categoryId: string;

    @Field(() => String)
    categoryType: CategoryType;

    @Field(() => Boolean)
    isAvailable: boolean;

    @Field(() => [PublicMenuOption])
    options: PublicMenuOption[];
}

@ObjectType()
export class LoadPublicMenuResponse {
    @Field(() => PublicTable)
    table: PublicTable;

    @Field(() => [PublicCategory])
    categories: PublicCategory[];

    @Field(() => [PublicMenuItem])
    menuItems: PublicMenuItem[];
}

// ─── Input Types ──────────────────────────────────────────
@InputType()
export class LoadPublicMenuDto {
    @Field()
    @IsString()
    @IsNotEmpty()
    qrToken: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    tableId?: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    categoryId?: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    keyword?: string;

    @Field(() => Boolean, { nullable: true })
    @IsBoolean()
    @IsOptional()
    onlyAvailable?: boolean;
}

// ─── Public Order Object Types ────────────────────────────
@ObjectType()
export class PublicOrderItem {
    @Field()
    _id: string;

    @Field()
    orderId: string;

    @Field()
    menuItemId: string;

    @Field({ nullable: true })
    categoryId?: string;

    @Field(() => String)
    itemType: CategoryType;

    @Field()
    menuItemName: string;

    @Field(() => Int)
    quantity: number;

    @Field(() => Float)
    unitPrice: number;

    @Field(() => Float)
    totalPrice: number;

    @Field(() => String)
    status: OrderStatus;

    @Field({ nullable: true })
    note?: string;

    @Field({ nullable: true })
    createdAt?: Date;
}

@ObjectType()
export class PublicOrder {
    @Field()
    _id: string;

    @Field()
    orderNumber: string;

    @Field()
    tableId: string;

    @Field()
    source: string;

    @Field(() => String)
    status: OrderStatus;

    @Field({ nullable: true })
    note?: string;

    @Field(() => Float)
    subTotal: number;

    @Field(() => Float)
    discount: number;

    @Field(() => Float)
    total: number;

    @Field(() => [PublicOrderItem])
    items: PublicOrderItem[];

    @Field({ nullable: true })
    createdAt?: Date;

    @Field({ nullable: true })
    updatedAt?: Date;
}

@ObjectType()
export class CreatePublicOrderResponse {
    @Field(() => Boolean)
    isNewOrder: boolean;

    @Field(() => PublicOrder)
    order: PublicOrder;

    @Field(() => [PublicOrderItem])
    addedItems: PublicOrderItem[];
}

// ─── Public Order Input Types ─────────────────────────────
@InputType()
export class PublicOrderItemInput {
    @Field()
    @IsString()
    @IsNotEmpty()
    menuItemId: string;

    @Field(() => Int)
    @IsInt()
    @Min(1)
    quantity: number;

    @Field(() => [String], { nullable: true })
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    optionIds?: string[];

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    note?: string;
}

@InputType()
export class CreatePublicOrderDto {
    @Field()
    @IsString()
    @IsNotEmpty()
    qrToken: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    tableId?: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    note?: string;

    @Field(() => [PublicOrderItemInput])
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => PublicOrderItemInput)
    items: PublicOrderItemInput[];
}

// ─── Load Public Table Order Types ────────────────────────
@InputType()
export class LoadPublicTableOrderDto {
    @Field()
    @IsString()
    @IsNotEmpty()
    qrToken: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    tableId?: string;
}

@ObjectType()
export class LoadPublicTableOrderResponse {
    @Field(() => PublicTable)
    table: PublicTable;

    @Field(() => PublicOrder, { nullable: true })
    order?: PublicOrder;
}
