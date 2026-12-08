import { ITableRepository } from '../../domain/repositories/table.repository.interface.js';
import { GenerateTableQrRequest, GenerateTableQrResponse } from '../../domain/models/table.model.js';
export declare class GenerateTableQrUseCase {
    private readonly tableRepository;
    constructor(tableRepository: ITableRepository);
    execute(params: GenerateTableQrRequest): Promise<GenerateTableQrResponse>;
}
