"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoadPublicTableOrderUseCase = void 0;
class LoadPublicTableOrderUseCase {
    constructor(publicQrRepository) {
        this.publicQrRepository = publicQrRepository;
    }
    async execute(params) {
        return await this.publicQrRepository.loadPublicTableOrder(params);
    }
}
exports.LoadPublicTableOrderUseCase = LoadPublicTableOrderUseCase;
//# sourceMappingURL=loadPublicTableOrder.usecase.js.map