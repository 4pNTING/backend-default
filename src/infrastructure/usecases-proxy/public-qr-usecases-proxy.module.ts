import { DynamicModule, Module } from '@nestjs/common';
import { DatabasePublicQrRepository } from '../repositories/public-qr/public-qr.repository';
import { RepositoriesModule } from '../repositories/repositories.module';
import { LoadPublicMenuUseCase } from '../../usecases/public-qr/loadPublicMenu.usecase';
import { CreatePublicOrderUseCase } from '../../usecases/public-qr/createPublicOrder.usecase';
import { LoadPublicTableOrderUseCase } from '../../usecases/public-qr/loadPublicTableOrder.usecase';

@Module({
    imports: [RepositoriesModule],
})
export class PublicQrUsecasesProxyModule {
    static LOAD_PUBLIC_MENU_PROXY = 'LoadPublicMenuProxy';
    static CREATE_PUBLIC_ORDER_PROXY = 'CreatePublicOrderProxy';
    static LOAD_PUBLIC_TABLE_ORDER_PROXY = 'LoadPublicTableOrderProxy';

    static register(): DynamicModule {
        return {
            module: PublicQrUsecasesProxyModule,
            providers: [
                {
                    inject: [DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule.LOAD_PUBLIC_MENU_PROXY,
                    useFactory: (repo: DatabasePublicQrRepository) => new LoadPublicMenuUseCase(repo),
                },
                {
                    inject: [DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule.CREATE_PUBLIC_ORDER_PROXY,
                    useFactory: (repo: DatabasePublicQrRepository) => new CreatePublicOrderUseCase(repo),
                },
                {
                    inject: [DatabasePublicQrRepository],
                    provide: PublicQrUsecasesProxyModule.LOAD_PUBLIC_TABLE_ORDER_PROXY,
                    useFactory: (repo: DatabasePublicQrRepository) => new LoadPublicTableOrderUseCase(repo),
                },
            ],
            exports: [
                PublicQrUsecasesProxyModule.LOAD_PUBLIC_MENU_PROXY,
                PublicQrUsecasesProxyModule.CREATE_PUBLIC_ORDER_PROXY,
                PublicQrUsecasesProxyModule.LOAD_PUBLIC_TABLE_ORDER_PROXY,
            ],
        };
    }
}
