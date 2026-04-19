import { ExchangeName } from '../entities/exchange-connection.entity';
export declare class AddExchangeConnectionDto {
    exchangeName: ExchangeName;
    connectionName: string;
    apiKey: string;
    apiSecret: string;
}
export declare class UpdateExchangeConnectionDto {
    connectionName?: string;
    apiKey?: string;
    apiSecret?: string;
}
export declare class ExchangeConnectionResponseDto {
    id: string;
    exchangeName: ExchangeName;
    connectionName: string;
    isActive: boolean;
    status: string;
    lastVerifiedAt: Date | null;
    errorMessage: string | null;
    createdAt: Date;
}
export declare class AddWidgetDto {
    widgetType: string;
    exchangeConnectionId?: string;
    symbol: string;
    positionX?: number;
    positionY?: number;
    width?: number;
    height?: number;
    settings?: Record<string, any>;
}
export declare class UpdateWidgetDto {
    positionX?: number;
    positionY?: number;
    width?: number;
    height?: number;
    settings?: Record<string, any>;
}
export declare class ExchangeInfoDto {
    id: string;
    name: string;
    label: string;
}
export declare const SUPPORTED_EXCHANGES: ExchangeInfoDto[];
