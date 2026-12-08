import { IPublicQrRepository } from '../../domain/repositories/public-qr.repository.interface.js';
import { LoadPublicTableOrderRequest, LoadPublicTableOrderResponse } from '../../domain/models/public-qr.model.js';
export declare class LoadPublicTableOrderUseCase {
    private readonly publicQrRepository;
    constructor(publicQrRepository: IPublicQrRepository);
    execute(params: LoadPublicTableOrderRequest): Promise<LoadPublicTableOrderResponse>;
}
