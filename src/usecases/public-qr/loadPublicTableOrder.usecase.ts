import { IPublicQrRepository } from '@domain/repositories/public-qr.repository.interface';
import { LoadPublicTableOrderRequest, LoadPublicTableOrderResponse } from '@domain/models/public-qr.model';

export class LoadPublicTableOrderUseCase {
    constructor(private readonly publicQrRepository: IPublicQrRepository) { }

    async execute(params: LoadPublicTableOrderRequest): Promise<LoadPublicTableOrderResponse> {
        return await this.publicQrRepository.loadPublicTableOrder(params);
    }
}
