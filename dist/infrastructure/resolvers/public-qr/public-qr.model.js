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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoadPublicTableOrderResponse = exports.LoadPublicTableOrderDto = exports.CreatePublicOrderDto = exports.PublicOrderItemInput = exports.CreatePublicOrderResponse = exports.PublicOrder = exports.PublicOrderItem = exports.LoadPublicMenuDto = exports.LoadPublicMenuResponse = exports.PublicMenuItem = exports.PublicMenuOption = exports.PublicCategory = exports.PublicTable = exports.PublicZone = void 0;
const graphql_1 = require("@nestjs/graphql");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const enum_1 = require("../../../domain/enums/enum");
let PublicZone = class PublicZone {
};
exports.PublicZone = PublicZone;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicZone.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicZone.prototype, "name", void 0);
exports.PublicZone = PublicZone = __decorate([
    (0, graphql_1.ObjectType)()
], PublicZone);
let PublicTable = class PublicTable {
};
exports.PublicTable = PublicTable;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicTable.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicTable.prototype, "number", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicTable.prototype, "zoneId", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], PublicTable.prototype, "capacity", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicTable.prototype, "status", void 0);
__decorate([
    (0, graphql_1.Field)(() => PublicZone, { nullable: true }),
    __metadata("design:type", PublicZone)
], PublicTable.prototype, "zone", void 0);
exports.PublicTable = PublicTable = __decorate([
    (0, graphql_1.ObjectType)()
], PublicTable);
let PublicCategory = class PublicCategory {
};
exports.PublicCategory = PublicCategory;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicCategory.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicCategory.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicCategory.prototype, "type", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicCategory.prototype, "description", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicCategory.prototype, "photo", void 0);
exports.PublicCategory = PublicCategory = __decorate([
    (0, graphql_1.ObjectType)()
], PublicCategory);
let PublicMenuOption = class PublicMenuOption {
};
exports.PublicMenuOption = PublicMenuOption;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuOption.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuOption.prototype, "menuItemId", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuOption.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicMenuOption.prototype, "extraPrice", void 0);
exports.PublicMenuOption = PublicMenuOption = __decorate([
    (0, graphql_1.ObjectType)()
], PublicMenuOption);
let PublicMenuItem = class PublicMenuItem {
};
exports.PublicMenuItem = PublicMenuItem;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "description", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "photo", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicMenuItem.prototype, "price", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "categoryId", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicMenuItem.prototype, "categoryType", void 0);
__decorate([
    (0, graphql_1.Field)(() => Boolean),
    __metadata("design:type", Boolean)
], PublicMenuItem.prototype, "isAvailable", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicMenuOption]),
    __metadata("design:type", Array)
], PublicMenuItem.prototype, "options", void 0);
exports.PublicMenuItem = PublicMenuItem = __decorate([
    (0, graphql_1.ObjectType)()
], PublicMenuItem);
let LoadPublicMenuResponse = class LoadPublicMenuResponse {
};
exports.LoadPublicMenuResponse = LoadPublicMenuResponse;
__decorate([
    (0, graphql_1.Field)(() => PublicTable),
    __metadata("design:type", PublicTable)
], LoadPublicMenuResponse.prototype, "table", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicCategory]),
    __metadata("design:type", Array)
], LoadPublicMenuResponse.prototype, "categories", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicMenuItem]),
    __metadata("design:type", Array)
], LoadPublicMenuResponse.prototype, "menuItems", void 0);
exports.LoadPublicMenuResponse = LoadPublicMenuResponse = __decorate([
    (0, graphql_1.ObjectType)()
], LoadPublicMenuResponse);
let LoadPublicMenuDto = class LoadPublicMenuDto {
};
exports.LoadPublicMenuDto = LoadPublicMenuDto;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], LoadPublicMenuDto.prototype, "qrToken", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], LoadPublicMenuDto.prototype, "tableId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], LoadPublicMenuDto.prototype, "categoryId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], LoadPublicMenuDto.prototype, "keyword", void 0);
__decorate([
    (0, graphql_1.Field)(() => Boolean, { nullable: true }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], LoadPublicMenuDto.prototype, "onlyAvailable", void 0);
exports.LoadPublicMenuDto = LoadPublicMenuDto = __decorate([
    (0, graphql_1.InputType)()
], LoadPublicMenuDto);
let PublicOrderItem = class PublicOrderItem {
};
exports.PublicOrderItem = PublicOrderItem;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "orderId", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "menuItemId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "categoryId", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "itemType", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "menuItemName", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], PublicOrderItem.prototype, "quantity", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicOrderItem.prototype, "unitPrice", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicOrderItem.prototype, "totalPrice", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "status", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicOrderItem.prototype, "note", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", Date)
], PublicOrderItem.prototype, "createdAt", void 0);
exports.PublicOrderItem = PublicOrderItem = __decorate([
    (0, graphql_1.ObjectType)()
], PublicOrderItem);
let PublicOrder = class PublicOrder {
};
exports.PublicOrder = PublicOrder;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrder.prototype, "_id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrder.prototype, "orderNumber", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrder.prototype, "tableId", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PublicOrder.prototype, "source", void 0);
__decorate([
    (0, graphql_1.Field)(() => String),
    __metadata("design:type", String)
], PublicOrder.prototype, "status", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PublicOrder.prototype, "note", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicOrder.prototype, "subTotal", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicOrder.prototype, "discount", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], PublicOrder.prototype, "total", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicOrderItem]),
    __metadata("design:type", Array)
], PublicOrder.prototype, "items", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", Date)
], PublicOrder.prototype, "createdAt", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", Date)
], PublicOrder.prototype, "updatedAt", void 0);
exports.PublicOrder = PublicOrder = __decorate([
    (0, graphql_1.ObjectType)()
], PublicOrder);
let CreatePublicOrderResponse = class CreatePublicOrderResponse {
};
exports.CreatePublicOrderResponse = CreatePublicOrderResponse;
__decorate([
    (0, graphql_1.Field)(() => Boolean),
    __metadata("design:type", Boolean)
], CreatePublicOrderResponse.prototype, "isNewOrder", void 0);
__decorate([
    (0, graphql_1.Field)(() => PublicOrder),
    __metadata("design:type", PublicOrder)
], CreatePublicOrderResponse.prototype, "order", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicOrderItem]),
    __metadata("design:type", Array)
], CreatePublicOrderResponse.prototype, "addedItems", void 0);
exports.CreatePublicOrderResponse = CreatePublicOrderResponse = __decorate([
    (0, graphql_1.ObjectType)()
], CreatePublicOrderResponse);
let PublicOrderItemInput = class PublicOrderItemInput {
};
exports.PublicOrderItemInput = PublicOrderItemInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PublicOrderItemInput.prototype, "menuItemId", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], PublicOrderItemInput.prototype, "quantity", void 0);
__decorate([
    (0, graphql_1.Field)(() => [String], { nullable: true }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], PublicOrderItemInput.prototype, "optionIds", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PublicOrderItemInput.prototype, "note", void 0);
exports.PublicOrderItemInput = PublicOrderItemInput = __decorate([
    (0, graphql_1.InputType)()
], PublicOrderItemInput);
let CreatePublicOrderDto = class CreatePublicOrderDto {
};
exports.CreatePublicOrderDto = CreatePublicOrderDto;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePublicOrderDto.prototype, "qrToken", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePublicOrderDto.prototype, "tableId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreatePublicOrderDto.prototype, "note", void 0);
__decorate([
    (0, graphql_1.Field)(() => [PublicOrderItemInput]),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PublicOrderItemInput),
    __metadata("design:type", Array)
], CreatePublicOrderDto.prototype, "items", void 0);
exports.CreatePublicOrderDto = CreatePublicOrderDto = __decorate([
    (0, graphql_1.InputType)()
], CreatePublicOrderDto);
let LoadPublicTableOrderDto = class LoadPublicTableOrderDto {
};
exports.LoadPublicTableOrderDto = LoadPublicTableOrderDto;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], LoadPublicTableOrderDto.prototype, "qrToken", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], LoadPublicTableOrderDto.prototype, "tableId", void 0);
exports.LoadPublicTableOrderDto = LoadPublicTableOrderDto = __decorate([
    (0, graphql_1.InputType)()
], LoadPublicTableOrderDto);
let LoadPublicTableOrderResponse = class LoadPublicTableOrderResponse {
};
exports.LoadPublicTableOrderResponse = LoadPublicTableOrderResponse;
__decorate([
    (0, graphql_1.Field)(() => PublicTable),
    __metadata("design:type", PublicTable)
], LoadPublicTableOrderResponse.prototype, "table", void 0);
__decorate([
    (0, graphql_1.Field)(() => PublicOrder, { nullable: true }),
    __metadata("design:type", PublicOrder)
], LoadPublicTableOrderResponse.prototype, "order", void 0);
exports.LoadPublicTableOrderResponse = LoadPublicTableOrderResponse = __decorate([
    (0, graphql_1.ObjectType)()
], LoadPublicTableOrderResponse);
//# sourceMappingURL=public-qr.model.js.map