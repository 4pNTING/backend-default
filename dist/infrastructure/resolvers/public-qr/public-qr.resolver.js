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
exports.PublicQrResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const public_qr_model_1 = require("./public-qr.model");
const public_qr_usecases_proxy_module_1 = require("../../usecases-proxy/public-qr-usecases-proxy.module");
const loadPublicMenu_usecase_1 = require("../../../usecases/public-qr/loadPublicMenu.usecase");
const createPublicOrder_usecase_1 = require("../../../usecases/public-qr/createPublicOrder.usecase");
const loadPublicTableOrder_usecase_1 = require("../../../usecases/public-qr/loadPublicTableOrder.usecase");
let PublicQrResolver = class PublicQrResolver {
    constructor(loadPublicMenuUseCase, createPublicOrderUseCase, loadPublicTableOrderUseCase) {
        this.loadPublicMenuUseCase = loadPublicMenuUseCase;
        this.createPublicOrderUseCase = createPublicOrderUseCase;
        this.loadPublicTableOrderUseCase = loadPublicTableOrderUseCase;
    }
    async loadPublicMenu(input) {
        return await this.loadPublicMenuUseCase.execute(input);
    }
    async createPublicOrder(input) {
        return await this.createPublicOrderUseCase.execute(input);
    }
    async loadPublicTableOrder(input) {
        return await this.loadPublicTableOrderUseCase.execute(input);
    }
};
exports.PublicQrResolver = PublicQrResolver;
__decorate([
    (0, graphql_1.Query)(() => public_qr_model_1.LoadPublicMenuResponse, { name: 'loadPublicMenu' }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [public_qr_model_1.LoadPublicMenuDto]),
    __metadata("design:returntype", Promise)
], PublicQrResolver.prototype, "loadPublicMenu", null);
__decorate([
    (0, graphql_1.Mutation)(() => public_qr_model_1.CreatePublicOrderResponse, { name: 'createPublicOrder' }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [public_qr_model_1.CreatePublicOrderDto]),
    __metadata("design:returntype", Promise)
], PublicQrResolver.prototype, "createPublicOrder", null);
__decorate([
    (0, graphql_1.Query)(() => public_qr_model_1.LoadPublicTableOrderResponse, { name: 'loadPublicTableOrder' }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [public_qr_model_1.LoadPublicTableOrderDto]),
    __metadata("design:returntype", Promise)
], PublicQrResolver.prototype, "loadPublicTableOrder", null);
exports.PublicQrResolver = PublicQrResolver = __decorate([
    (0, graphql_1.Resolver)(),
    __param(0, (0, common_1.Inject)(public_qr_usecases_proxy_module_1.PublicQrUsecasesProxyModule.LOAD_PUBLIC_MENU_PROXY)),
    __param(1, (0, common_1.Inject)(public_qr_usecases_proxy_module_1.PublicQrUsecasesProxyModule.CREATE_PUBLIC_ORDER_PROXY)),
    __param(2, (0, common_1.Inject)(public_qr_usecases_proxy_module_1.PublicQrUsecasesProxyModule.LOAD_PUBLIC_TABLE_ORDER_PROXY)),
    __metadata("design:paramtypes", [loadPublicMenu_usecase_1.LoadPublicMenuUseCase,
        createPublicOrder_usecase_1.CreatePublicOrderUseCase,
        loadPublicTableOrder_usecase_1.LoadPublicTableOrderUseCase])
], PublicQrResolver);
//# sourceMappingURL=public-qr.resolver.js.map