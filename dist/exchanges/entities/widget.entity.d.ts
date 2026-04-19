import { User } from '../../users/entities/user.entity';
import { ExchangeConnection } from './exchange-connection.entity';
export declare enum WidgetType {
    ORDER_BOOK = "orderbook",
    TIME_AND_SALES = "trades",
    CHART = "chart",
    ORDER_PANEL = "orderpanel",
    ORDERS_LIST = "orders"
}
export declare class Widget {
    id: string;
    userId: string;
    widgetType: WidgetType;
    exchangeConnectionId: string;
    symbol: string;
    positionX: number;
    positionY: number;
    width: number;
    height: number;
    settings: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    exchangeConnection: ExchangeConnection;
}
