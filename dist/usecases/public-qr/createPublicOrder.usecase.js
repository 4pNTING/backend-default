"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePublicOrderUseCase = void 0;
class CreatePublicOrderUseCase {
    constructor(publicQrRepository) {
        this.publicQrRepository = publicQrRepository;
    }
    async execute(params) {
        return await this.publicQrRepository.createPublicOrder(params);
    }
}
exports.CreatePublicOrderUseCase = CreatePublicOrderUseCase;
//# sourceMappingURL=createPublicOrder.usecase.js.map