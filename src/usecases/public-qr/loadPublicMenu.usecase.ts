import { IPublicQrRepository } from '@domain/repositories/public-qr.repository.interface';
import { LoadPublicMenuRequest, LoadPublicMenuResponse } from '@domain/models/public-qr.model';

export class LoadPublicMenuUseCase {
    constructor(private readonly publicQrRepository: IPublicQrRepository) { }

    async execute(params: LoadPublicMenuRequest): Promise<LoadPublicMenuResponse> {
        return await this.publicQrRepository.loadPublicMenu(params);
    }
}
