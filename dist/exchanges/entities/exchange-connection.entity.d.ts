import { User } from '../../users/entities/user.entity';
import { Widget } from './widget.entity';
export declare enum ExchangeName {
    BINANCE = "binance",
    BYBIT = "bybit",
    OKX = "okx",
    KUCOIN = "kucoin"
}
export declare enum ConnectionStatus {
    PENDING = "pending",
    CONNECTED = "connected",
    ERROR = "error"
}
export declare class ExchangeConnection {
    id: string;
    userId: string;
    exchangeName: ExchangeName;
    connectionName: string;
    apiKeyEncrypted: string;
    apiSecretEncrypted: string;
    isActive: boolean;
    lastVerifiedAt: Date;
    status: ConnectionStatus;
    errorMessage: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    widgets: Widget[];
}
