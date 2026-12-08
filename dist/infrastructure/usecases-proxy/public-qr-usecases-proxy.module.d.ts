import { DynamicModule } from '@nestjs/common';
export declare class PublicQrUsecasesProxyModule {
    static LOAD_PUBLIC_MENU_PROXY: string;
    static CREATE_PUBLIC_ORDER_PROXY: string;
    static LOAD_PUBLIC_TABLE_ORDER_PROXY: string;
    static register(): DynamicModule;
}
