"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebsocketGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_1 = require("@nestjs/jwt");
const common_1 = require("@nestjs/common");
const ccxt = __importStar(require("ccxt"));
let WebsocketGateway = class WebsocketGateway {
    constructor(jwtService) {
        this.jwtService = jwtService;
        this.subscribedStreams = new Map();
        this.userConnections = new Map();
    }
    async handleConnection(client) {
        try {
            const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
            if (!token) {
                client.disconnect();
                return;
            }
            const payload = await this.jwtService.verifyAsync(token);
            client.data.userId = payload.sub;
            const connections = this.userConnections.get(payload.sub);
            if (!connections) {
                this.userConnections.set(payload.sub, new Set());
            }
            this.userConnections.get(payload.sub)?.add(client.id);
            console.log(`Client connected: ${client.id}, user: ${payload.sub}`);
        }
        catch (error) {
            console.log('WebSocket connection rejected:', error.message);
            client.disconnect();
        }
    }
    handleDisconnect(client) {
        const userId = client.data.userId;
        if (userId) {
            const connections = this.userConnections.get(userId);
            if (connections) {
                connections.delete(client.id);
                if (connections.size === 0) {
                    this.userConnections.delete(userId);
                    this.cleanupUserSubscriptions(userId);
                }
            }
        }
        console.log(`Client disconnected: ${client.id}`);
    }
    cleanupUserSubscriptions(userId) {
        const toRemove = [];
        for (const [key, stream] of this.subscribedStreams.entries()) {
            if (stream.connectionId.startsWith(userId)) {
                toRemove.push(key);
            }
        }
        toRemove.forEach(key => this.subscribedStreams.delete(key));
    }
    async handleSubscribe(client, data) {
        const { connectionId, symbol, streamType, exchangeName, apiKey, apiSecret } = data;
        const userId = client.data.userId;
        const streamKey = `${connectionId}:${symbol}:${streamType}`;
        if (this.subscribedStreams.has(streamKey)) {
            return { success: true, message: 'Already subscribed' };
        }
        try {
            const exchangeClass = ccxt[exchangeName];
            if (!exchangeClass) {
                return { success: false, error: `Unsupported exchange: ${exchangeName}` };
            }
            const exchange = new exchangeClass({
                apiKey,
                secret: apiSecret,
                enableRateLimit: true,
            });
            await this.subscribeToStream(exchange, exchangeName, symbol, streamType, streamKey, userId);
            this.subscribedStreams.set(streamKey, {
                connectionId,
                symbol,
                streamType,
                exchange,
            });
            return { success: true, message: `Subscribed to ${streamType} for ${symbol}` };
        }
        catch (error) {
            console.error('Subscription error:', error);
            return { success: false, error: error.message };
        }
    }
    async handleUnsubscribe(client, data) {
        const { connectionId, symbol, streamType } = data;
        const streamKey = `${connectionId}:${symbol}:${streamType}`;
        if (this.subscribedStreams.has(streamKey)) {
            const stream = this.subscribedStreams.get(streamKey);
            this.subscribedStreams.delete(streamKey);
        }
        return { success: true, message: `Unsubscribed from ${streamType} for ${symbol}` };
    }
    async subscribeToStream(exchange, exchangeName, symbol, streamType, streamKey, userId) {
        if (exchangeName === 'binance') {
            await this.setupBinanceStream(exchange, symbol, streamType, streamKey, userId);
        }
        else if (exchangeName === 'bybit') {
            await this.setupBybitStream(exchange, symbol, streamType, streamKey, userId);
        }
        else {
            this.setupPolling(exchange, symbol, streamType, streamKey, userId);
        }
    }
    async setupBinanceStream(exchange, symbol, streamType, streamKey, userId) {
        const wsEndpoint = 'wss://stream.binance.com:9443/ws';
        const streams = this.getBinanceStreamName(symbol, streamType);
        console.log(`Setting up Binance WebSocket: ${wsEndpoint}/${streams}`);
        this.setupPolling(exchange, symbol, streamType, streamKey, userId);
    }
    async setupBybitStream(exchange, symbol, streamType, streamKey, userId) {
        console.log(`Setting up Bybit WebSocket for ${symbol} ${streamType}`);
        this.setupPolling(exchange, symbol, streamType, streamKey, userId);
    }
    getBinanceStreamName(symbol, streamType) {
        const lowerSymbol = symbol.toLowerCase();
        switch (streamType) {
            case 'orderbook':
                return `${lowerSymbol}@depth20@100ms`;
            case 'trades':
                return `${lowerSymbol}@trade`;
            case 'ticker':
                return `${lowerSymbol}@ticker`;
            default:
                return `${lowerSymbol}@trade`;
        }
    }
    setupPolling(exchange, symbol, streamType, streamKey, userId) {
        const interval = streamType === 'ticker' ? 1000 : 2000;
        const poll = async () => {
            try {
                let data;
                switch (streamType) {
                    case 'orderbook':
                        data = await exchange.fetchOrderBook(symbol);
                        break;
                    case 'trades':
                        const trades = await exchange.fetchTrades(symbol, undefined, 20);
                        data = trades.slice(0, 10);
                        break;
                    case 'ticker':
                        data = await exchange.fetchTicker(symbol);
                        break;
                }
                this.sendToUser(userId, streamKey, data);
            }
            catch (error) {
                console.error(`Polling error for ${streamKey}:`, error.message);
            }
        };
        const intervalId = setInterval(poll, interval);
        this.subscribedStreams.get(streamKey);
    }
    sendToUser(userId, streamKey, data) {
        const connections = this.userConnections.get(userId);
        if (!connections)
            return;
        const eventName = `stream:${streamKey}`;
        connections.forEach(clientId => {
            this.server.to(clientId).emit(eventName, data);
        });
    }
};
exports.WebsocketGateway = WebsocketGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], WebsocketGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('subscribe'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], WebsocketGateway.prototype, "handleSubscribe", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('unsubscribe'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], WebsocketGateway.prototype, "handleUnsubscribe", null);
exports.WebsocketGateway = WebsocketGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:5173',
            credentials: true,
        },
    }),
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], WebsocketGateway);
//# sourceMappingURL=websocket.gateway.js.map