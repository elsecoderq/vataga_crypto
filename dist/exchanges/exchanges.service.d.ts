import { Repository } from 'typeorm';
import { ExchangeConnection } from './entities/exchange-connection.entity';
import { Widget } from './entities/widget.entity';
import { EncryptionService } from '../common/encryption.service';
import { AddExchangeConnectionDto, UpdateExchangeConnectionDto, ExchangeConnectionResponseDto, AddWidgetDto, UpdateWidgetDto, ExchangeInfoDto } from './dto/exchange.dto';
export declare class ExchangesService {
    private readonly connectionRepository;
    private readonly widgetRepository;
    private readonly encryptionService;
    constructor(connectionRepository: Repository<ExchangeConnection>, widgetRepository: Repository<Widget>, encryptionService: EncryptionService);
    addConnection(userId: string, dto: AddExchangeConnectionDto): Promise<ExchangeConnectionResponseDto>;
    verifyConnection(connection: ExchangeConnection): Promise<void>;
    getConnections(userId: string): Promise<ExchangeConnectionResponseDto[]>;
    getExchanges(): Promise<ExchangeInfoDto[]>;
    getConnection(userId: string, connectionId: string): Promise<ExchangeConnection>;
    updateConnection(userId: string, connectionId: string, dto: UpdateExchangeConnectionDto): Promise<ExchangeConnectionResponseDto>;
    deleteConnection(userId: string, connectionId: string): Promise<void>;
    addWidget(userId: string, dto: AddWidgetDto): Promise<Widget>;
    getWidgets(userId: string): Promise<Widget[]>;
    updateWidget(userId: string, widgetId: string, dto: UpdateWidgetDto): Promise<Widget>;
    deleteWidget(userId: string, widgetId: string): Promise<void>;
    private createExchangeInstance;
    getDecryptedCredentials(connection: ExchangeConnection): Promise<{
        apiKey: string;
        apiSecret: string;
    }>;
    getOrderBook(connectionId: string, symbol: string): Promise<any>;
    getTrades(connectionId: string, symbol: string, limit?: number): Promise<any[]>;
    getTicker(connectionId: string, symbol: string): Promise<any>;
    createOrder(connectionId: string, symbol: string, side: 'buy' | 'sell', type: 'market' | 'limit', amount: number, price?: number): Promise<any>;
    getOpenOrders(connectionId: string, symbol: string): Promise<any[]>;
    cancelOrder(connectionId: string, orderId: string, symbol: string): Promise<any>;
    private toConnectionResponse;
}
