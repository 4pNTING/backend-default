import { IPublicQrRepository } from '../../domain/repositories/public-qr.repository.interface.js';
import { CreatePublicOrderRequest, CreatePublicOrderResponse } from '../../domain/models/public-qr.model.js';
export declare class CreatePublicOrderUseCase {
    private readonly publicQrRepository;
    constructor(publicQrRepository: IPublicQrRepository);
    execute(params: CreatePublicOrderRequest): Promise<CreatePublicOrderResponse>;
}
