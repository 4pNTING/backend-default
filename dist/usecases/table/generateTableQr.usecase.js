"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateTableQrUseCase = void 0;
class GenerateTableQrUseCase {
    constructor(tableRepository) {
        this.tableRepository = tableRepository;
    }
    async execute(params) {
        return await this.tableRepository.generateQrToken(params);
    }
}
exports.GenerateTableQrUseCase = GenerateTableQrUseCase;
//# sourceMappingURL=generateTableQr.usecase.js.map