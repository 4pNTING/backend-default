import { IPublicQrRepository } from '../../domain/repositories/public-qr.repository.interface.js';
import { LoadPublicMenuRequest, LoadPublicMenuResponse } from '../../domain/models/public-qr.model.js';
export declare class LoadPublicMenuUseCase {
    private readonly publicQrRepository;
    constructor(publicQrRepository: IPublicQrRepository);
    execute(params: LoadPublicMenuRequest): Promise<LoadPublicMenuResponse>;
}
