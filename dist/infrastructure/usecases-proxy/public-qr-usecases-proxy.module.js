"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PublicQrUsecasesProxyModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicQrUsecasesProxyModule = void 0;
const common_1 = require("@nestjs/common");
const public_qr_repository_1 = require("../repositories/public-qr/public-qr.repository");
const repositories_module_1 = require("../repositories/repositories.module");
const loadPublicMenu_usecase_1 = require("../../usecases/public-qr/loadPublicMenu.usecase");
const createPublicOrder_usecase_1 = require("../../usecases/public-qr/createPublicOrder.usecase");
const loadPublicTableOrder_usecase_1 = require("../../usecases/public-qr/loadPublicTableOrder.usecase");
let PublicQrUsecasesProxyModule = PublicQrUsecasesProxyModule_1 = class PublicQrUsecasesProxyModule {
    static register() {
        return {
            module: PublicQrUsecasesProxyModule_1,
            providers: [
                {
                    inject: [public_qr_repository_1.DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule_1.LOAD_PUBLIC_MENU_PROXY,
                    useFactory: (repo) => new loadPublicMenu_usecase_1.LoadPublicMenuUseCase(repo),
                },
                {
                    inject: [public_qr_repository_1.DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule_1.CREATE_PUBLIC_ORDER_PROXY,
                    useFactory: (repo) => new createPublicOrder_usecase_1.CreatePublicOrderUseCase(repo),
                },
                {
                    inject: [public_qr_repository_1.DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule_1.LOAD_PUBLIC_TABLE_ORDER_PROXY,
                    useFactory: (repo) => new loadPublicTableOrder_usecase_1.LoadPublicTableOrderUseCase(repo),
                },
            ],
            exports: [
                PublicQrUsecasesProxyModule_1.LOAD_PUBLIC_MENU_PROXY,
                PublicQrUsecasesProxyModule_1.CREATE_PUBLIC_ORDER_PROXY,
                PublicQrUsecasesProxyModule_1.LOAD_PUBLIC_TABLE_ORDER_PROXY,
            ],
        };
    }
};
exports.PublicQrUsecasesProxyModule = PublicQrUsecasesProxyModule;
PublicQrUsecasesProxyModule.LOAD_PUBLIC_MENU_PROXY = 'LoadPublicMenuProxy';
PublicQrUsecasesProxyModule.CREATE_PUBLIC_ORDER_PROXY = 'CreatePublicOrderProxy';
PublicQrUsecasesProxyModule.LOAD_PUBLIC_TABLE_ORDER_PROXY = 'LoadPublicTableOrderProxy';
exports.PublicQrUsecasesProxyModule = PublicQrUsecasesProxyModule = PublicQrUsecasesProxyModule_1 = __decorate([
    (0, common_1.Module)({
        imports: [repositories_module_1.RepositoriesModule],
    })
], PublicQrUsecasesProxyModule);
//# sourceMappingURL=public-qr-usecases-proxy.module.js.map