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
exports.ExchangesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ccxt = __importStar(require("ccxt"));
const exchange_connection_entity_1 = require("./entities/exchange-connection.entity");
const widget_entity_1 = require("./entities/widget.entity");
const encryption_service_1 = require("../common/encryption.service");
const exchange_dto_1 = require("./dto/exchange.dto");
let ExchangesService = class ExchangesService {
    constructor(connectionRepository, widgetRepository, encryptionService) {
        this.connectionRepository = connectionRepository;
        this.widgetRepository = widgetRepository;
        this.encryptionService = encryptionService;
    }
    async addConnection(userId, dto) {
        const apiKeyEncrypted = this.encryptionService.encrypt(dto.apiKey);
        const apiSecretEncrypted = this.encryptionService.encrypt(dto.apiSecret);
        const connection = this.connectionRepository.create({
            userId,
            exchangeName: dto.exchangeName,
            connectionName: dto.connectionName,
            apiKeyEncrypted,
            apiSecretEncrypted,
            status: exchange_connection_entity_1.ConnectionStatus.PENDING,
        });
        await this.connectionRepository.save(connection);
        await this.verifyConnection(connection);
        return this.toConnectionResponse(connection);
    }
    async verifyConnection(connection) {
        try {
            const exchange = this.createExchangeInstance(connection);
            await exchange.fetchBalance();
            await this.connectionRepository.update(connection.id, {
                status: exchange_connection_entity_1.ConnectionStatus.CONNECTED,
                lastVerifiedAt: new Date(),
                isActive: true,
            });
        }
        catch (error) {
            await this.connectionRepository.update(connection.id, {
                status: exchange_connection_entity_1.ConnectionStatus.ERROR,
                errorMessage: error.message || 'Failed to verify connection',
                isActive: false,
            });
            throw new common_1.BadRequestException(`Failed to connect to ${connection.exchangeName}: ${error.message}`);
        }
    }
    async getConnections(userId) {
        const connections = await this.connectionRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
        return connections.map(this.toConnectionResponse);
    }
    async getExchanges() {
        return exchange_dto_1.SUPPORTED_EXCHANGES;
    }
    async getConnection(userId, connectionId) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, userId },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Connection not found');
        }
        return connection;
    }
    async updateConnection(userId, connectionId, dto) {
        const connection = await this.getConnection(userId, connectionId);
        const updateData = {};
        if (dto.connectionName) {
            updateData.connectionName = dto.connectionName;
        }
        if (dto.apiKey || dto.apiSecret) {
            if (dto.apiKey) {
                updateData.apiKeyEncrypted = this.encryptionService.encrypt(dto.apiKey);
            }
            if (dto.apiSecret) {
                updateData.apiSecretEncrypted = this.encryptionService.encrypt(dto.apiSecret);
            }
            const updatedConnection = { ...connection, ...updateData };
            await this.verifyConnection(updatedConnection);
        }
        await this.connectionRepository.update(connectionId, updateData);
        const updated = await this.getConnection(userId, connectionId);
        return this.toConnectionResponse(updated);
    }
    async deleteConnection(userId, connectionId) {
        const connection = await this.getConnection(userId, connectionId);
        await this.connectionRepository.remove(connection);
    }
    async addWidget(userId, dto) {
        const widget = this.widgetRepository.create({
            userId,
            widgetType: dto.widgetType,
            exchangeConnectionId: dto.exchangeConnectionId,
            symbol: dto.symbol.toUpperCase(),
            positionX: dto.positionX || 0,
            positionY: dto.positionY || 0,
            width: dto.width || 400,
            height: dto.height || 300,
            settings: dto.settings || {},
        });
        return this.widgetRepository.save(widget);
    }
    async getWidgets(userId) {
        return this.widgetRepository.find({
            where: { userId },
            order: { positionY: 'ASC', positionX: 'ASC' },
        });
    }
    async updateWidget(userId, widgetId, dto) {
        const widget = await this.widgetRepository.findOne({
            where: { id: widgetId, userId },
        });
        if (!widget) {
            throw new common_1.NotFoundException('Widget not found');
        }
        await this.widgetRepository.update(widgetId, dto);
        const updatedWidget = await this.widgetRepository.findOne({ where: { id: widgetId } });
        if (!updatedWidget) {
            throw new common_1.NotFoundException('Widget not found');
        }
        return updatedWidget;
    }
    async deleteWidget(userId, widgetId) {
        const widget = await this.widgetRepository.findOne({
            where: { id: widgetId, userId },
        });
        if (!widget) {
            throw new common_1.NotFoundException('Widget not found');
        }
        await this.widgetRepository.remove(widget);
    }
    createExchangeInstance(connection) {
        const apiKey = this.encryptionService.decrypt(connection.apiKeyEncrypted);
        const apiSecret = this.encryptionService.decrypt(connection.apiSecretEncrypted);
        const exchangeClass = ccxt[connection.exchangeName];
        if (!exchangeClass) {
            throw new common_1.BadRequestException(`Unsupported exchange: ${connection.exchangeName}`);
        }
        return new exchangeClass({
            apiKey,
            secret: apiSecret,
            enableRateLimit: true,
        });
    }
    async getDecryptedCredentials(connection) {
        return {
            apiKey: this.encryptionService.decrypt(connection.apiKeyEncrypted),
            apiSecret: this.encryptionService.decrypt(connection.apiSecretEncrypted),
        };
    }
    async getOrderBook(connectionId, symbol) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        return exchange.fetchOrderBook(symbol);
    }
    async getTrades(connectionId, symbol, limit = 50) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        return exchange.fetchTrades(symbol, undefined, limit);
    }
    async getTicker(connectionId, symbol) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        return exchange.fetchTicker(symbol);
    }
    async createOrder(connectionId, symbol, side, type, amount, price) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        const orderParams = { symbol, side, type, amount };
        if (type === 'limit' && price) {
            orderParams.price = price;
        }
        return exchange.createOrder(orderParams.symbol, orderParams.type, orderParams.side, orderParams.amount, orderParams.price);
    }
    async getOpenOrders(connectionId, symbol) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        return exchange.fetchOpenOrders(symbol);
    }
    async cancelOrder(connectionId, orderId, symbol) {
        const connection = await this.connectionRepository.findOne({
            where: { id: connectionId, isActive: true },
        });
        if (!connection) {
            throw new common_1.NotFoundException('Active connection not found');
        }
        const exchange = this.createExchangeInstance(connection);
        return exchange.cancelOrder(orderId, symbol);
    }
    toConnectionResponse(connection) {
        return {
            id: connection.id,
            exchangeName: connection.exchangeName,
            connectionName: connection.connectionName,
            isActive: connection.isActive,
            status: connection.status,
            lastVerifiedAt: connection.lastVerifiedAt,
            errorMessage: connection.errorMessage,
            createdAt: connection.createdAt,
        };
    }
};
exports.ExchangesService = ExchangesService;
exports.ExchangesService = ExchangesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exchange_connection_entity_1.ExchangeConnection)),
    __param(1, (0, typeorm_1.InjectRepository)(widget_entity_1.Widget)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        encryption_service_1.EncryptionService])
], ExchangesService);
//# sourceMappingURL=exchanges.service.js.map