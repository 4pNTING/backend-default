import { ITableRepository } from '@domain/repositories/table.repository.interface';
import { GenerateTableQrRequest, GenerateTableQrResponse } from '@domain/models/table.model';

export class GenerateTableQrUseCase {
    constructor(private readonly tableRepository: ITableRepository) { }

    async execute(params: GenerateTableQrRequest): Promise<GenerateTableQrResponse> {
        return await this.tableRepository.generateQrToken(params);
    }
}
