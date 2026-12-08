import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import {
    LoadPublicMenuDto,
    LoadPublicMenuResponse,
    CreatePublicOrderDto,
    CreatePublicOrderResponse,
    LoadPublicTableOrderDto,
    LoadPublicTableOrderResponse,
} from './public-qr.model';
import { PublicQrUsecasesProxyModule } from '../../usecases-proxy/public-qr-usecases-proxy.module';
import { LoadPublicMenuUseCase } from '../../../usecases/public-qr/loadPublicMenu.usecase';
import { CreatePublicOrderUseCase } from '../../../usecases/public-qr/createPublicOrder.usecase';
import { LoadPublicTableOrderUseCase } from '../../../usecases/public-qr/loadPublicTableOrder.usecase';

/**
 * Public QR Ordering Resolver (No User JWT Required)
 * Secured by table qrToken validation.
 */
@Resolver()
export class PublicQrResolver {
    constructor(
        @Inject(PublicQrUsecasesProxyModule.LOAD_PUBLIC_MENU_PROXY)
        private readonly loadPublicMenuUseCase: LoadPublicMenuUseCase,

        @Inject(PublicQrUsecasesProxyModule.CREATE_PUBLIC_ORDER_PROXY)
        private readonly createPublicOrderUseCase: CreatePublicOrderUseCase,

        @Inject(PublicQrUsecasesProxyModule.LOAD_PUBLIC_TABLE_ORDER_PROXY)
        private readonly loadPublicTableOrderUseCase: LoadPublicTableOrderUseCase,
    ) { }

    @Query(() => LoadPublicMenuResponse, { name: 'loadPublicMenu' })
    async loadPublicMenu(@Args('input') input: LoadPublicMenuDto) {
        return await this.loadPublicMenuUseCase.execute(input);
    }

    @Mutation(() => CreatePublicOrderResponse, { name: 'createPublicOrder' })
    async createPublicOrder(@Args('input') input: CreatePublicOrderDto) {
        return await this.createPublicOrderUseCase.execute(input);
    }

    @Query(() => LoadPublicTableOrderResponse, { name: 'loadPublicTableOrder' })
    async loadPublicTableOrder(@Args('input') input: LoadPublicTableOrderDto) {
        return await this.loadPublicTableOrderUseCase.execute(input);
    }
}
