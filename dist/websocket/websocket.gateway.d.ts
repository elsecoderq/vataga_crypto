import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
export declare class WebsocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwtService;
    server: Server;
    private subscribedStreams;
    private userConnections;
    constructor(jwtService: JwtService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    private cleanupUserSubscriptions;
    handleSubscribe(client: Socket, data: {
        connectionId: string;
        symbol: string;
        streamType: 'orderbook' | 'trades' | 'ticker';
        exchangeName: string;
        apiKey: string;
        apiSecret: string;
    }): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
    handleUnsubscribe(client: Socket, data: {
        connectionId: string;
        symbol: string;
        streamType: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    private subscribeToStream;
    private setupBinanceStream;
    private setupBybitStream;
    private getBinanceStreamName;
    private setupPolling;
    private sendToUser;
}
