import { LoadPublicMenuDto, CreatePublicOrderDto, LoadPublicTableOrderDto } from './public-qr.model';
import { LoadPublicMenuUseCase } from '../../../usecases/public-qr/loadPublicMenu.usecase';
import { CreatePublicOrderUseCase } from '../../../usecases/public-qr/createPublicOrder.usecase';
import { LoadPublicTableOrderUseCase } from '../../../usecases/public-qr/loadPublicTableOrder.usecase';
export declare class PublicQrResolver {
    private readonly loadPublicMenuUseCase;
    private readonly createPublicOrderUseCase;
    private readonly loadPublicTableOrderUseCase;
    constructor(loadPublicMenuUseCase: LoadPublicMenuUseCase, createPublicOrderUseCase: CreatePublicOrderUseCase, loadPublicTableOrderUseCase: LoadPublicTableOrderUseCase);
    loadPublicMenu(input: LoadPublicMenuDto): Promise<import("../../../domain/models/public-qr.model").LoadPublicMenuResponse>;
    createPublicOrder(input: CreatePublicOrderDto): Promise<import("../../../domain/models/public-qr.model").CreatePublicOrderResponse>;
    loadPublicTableOrder(input: LoadPublicTableOrderDto): Promise<import("../../../domain/models/public-qr.model").LoadPublicTableOrderResponse>;
}
