import { ExchangesService } from './exchanges.service';
import { AddExchangeConnectionDto, UpdateExchangeConnectionDto, AddWidgetDto, UpdateWidgetDto } from './dto/exchange.dto';
export declare class ExchangesController {
    private readonly exchangesService;
    constructor(exchangesService: ExchangesService);
    addConnection(req: any, dto: AddExchangeConnectionDto): Promise<import("./dto/exchange.dto").ExchangeConnectionResponseDto>;
    getConnections(req: any): Promise<import("./dto/exchange.dto").ExchangeConnectionResponseDto[]>;
    getExchanges(): Promise<import("./dto/exchange.dto").ExchangeInfoDto[]>;
    getConnection(req: any, id: string): Promise<import("./entities/exchange-connection.entity").ExchangeConnection>;
    updateConnection(req: any, id: string, dto: UpdateExchangeConnectionDto): Promise<import("./dto/exchange.dto").ExchangeConnectionResponseDto>;
    deleteConnection(req: any, id: string): Promise<void>;
    addWidget(req: any, dto: AddWidgetDto): Promise<import("./entities/widget.entity").Widget>;
    getWidgets(req: any): Promise<import("./entities/widget.entity").Widget[]>;
    updateWidget(req: any, id: string, dto: UpdateWidgetDto): Promise<import("./entities/widget.entity").Widget>;
    deleteWidget(req: any, id: string): Promise<void>;
    getOrderBook(req: any, connectionId: string, symbol: string): Promise<any>;
    getTrades(req: any, connectionId: string, symbol: string): Promise<any[]>;
    getTicker(req: any, connectionId: string, symbol: string): Promise<any>;
    createOrder(req: any, connectionId: string, body: {
        symbol: string;
        side: 'buy' | 'sell';
        type: 'market' | 'limit';
        amount: number;
        price?: number;
    }): Promise<any>;
    getOpenOrders(req: any, connectionId: string, symbol: string): Promise<any[]>;
    cancelOrder(req: any, connectionId: string, orderId: string, body: {
        symbol: string;
    }): Promise<any>;
}
