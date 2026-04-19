"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeConnection = exports.ConnectionStatus = exports.ExchangeName = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../users/entities/user.entity");
const widget_entity_1 = require("./widget.entity");
var ExchangeName;
(function (ExchangeName) {
    ExchangeName["BINANCE"] = "binance";
    ExchangeName["BYBIT"] = "bybit";
    ExchangeName["OKX"] = "okx";
    ExchangeName["KUCOIN"] = "kucoin";
})(ExchangeName || (exports.ExchangeName = ExchangeName = {}));
var ConnectionStatus;
(function (ConnectionStatus) {
    ConnectionStatus["PENDING"] = "pending";
    ConnectionStatus["CONNECTED"] = "connected";
    ConnectionStatus["ERROR"] = "error";
})(ConnectionStatus || (exports.ConnectionStatus = ConnectionStatus = {}));
let ExchangeConnection = class ExchangeConnection {
};
exports.ExchangeConnection = ExchangeConnection;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'exchange_name', length: 50 }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "exchangeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'connection_name', length: 100 }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "connectionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'api_key_encrypted', type: 'text' }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "apiKeyEncrypted", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'api_secret_encrypted', type: 'text' }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "apiSecretEncrypted", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', default: true }),
    __metadata("design:type", Boolean)
], ExchangeConnection.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_verified_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], ExchangeConnection.prototype, "lastVerifiedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'status', default: ConnectionStatus.PENDING }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'text', nullable: true }),
    __metadata("design:type", String)
], ExchangeConnection.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ExchangeConnection.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], ExchangeConnection.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.exchangeConnections),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], ExchangeConnection.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => widget_entity_1.Widget, (widget) => widget.exchangeConnection),
    __metadata("design:type", Array)
], ExchangeConnection.prototype, "widgets", void 0);
exports.ExchangeConnection = ExchangeConnection = __decorate([
    (0, typeorm_1.Entity)('exchange_connections')
], ExchangeConnection);
//# sourceMappingURL=exchange-connection.entity.js.map