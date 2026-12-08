import {
    LoadPublicMenuRequest,
    LoadPublicMenuResponse,
    CreatePublicOrderRequest,
    CreatePublicOrderResponse,
    LoadPublicTableOrderRequest,
    LoadPublicTableOrderResponse,
} from '../models/public-qr.model';

export interface IPublicQrRepository {
    loadPublicMenu(params: LoadPublicMenuRequest): Promise<LoadPublicMenuResponse>;
    createPublicOrder(params: CreatePublicOrderRequest): Promise<CreatePublicOrderResponse>;
    loadPublicTableOrder(params: LoadPublicTableOrderRequest): Promise<LoadPublicTableOrderResponse>;
}
