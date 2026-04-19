import { ExchangeConnection } from '../../exchanges/entities/exchange-connection.entity';
export declare class User {
    id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
    exchangeConnections: ExchangeConnection[];
}
