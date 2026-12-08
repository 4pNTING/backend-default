"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoadPublicMenuUseCase = void 0;
class LoadPublicMenuUseCase {
    constructor(publicQrRepository) {
        this.publicQrRepository = publicQrRepository;
    }
    async execute(params) {
        return await this.publicQrRepository.loadPublicMenu(params);
    }
}
exports.LoadPublicMenuUseCase = LoadPublicMenuUseCase;
//# sourceMappingURL=loadPublicMenu.usecase.js.map