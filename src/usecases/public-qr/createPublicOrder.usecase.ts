import { IPublicQrRepository } from '@domain/repositories/public-qr.repository.interface';
import { CreatePublicOrderRequest, CreatePublicOrderResponse } from '@domain/models/public-qr.model';

export class CreatePublicOrderUseCase {
    constructor(private readonly publicQrRepository: IPublicQrRepository) { }

    async execute(params: CreatePublicOrderRequest): Promise<CreatePublicOrderResponse> {
        return await this.publicQrRepository.createPublicOrder(params);
    }
}
