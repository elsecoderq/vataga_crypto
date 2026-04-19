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
exports.SUPPORTED_EXCHANGES = exports.ExchangeInfoDto = exports.UpdateWidgetDto = exports.AddWidgetDto = exports.ExchangeConnectionResponseDto = exports.UpdateExchangeConnectionDto = exports.AddExchangeConnectionDto = void 0;
const class_validator_1 = require("class-validator");
const exchange_connection_entity_1 = require("../entities/exchange-connection.entity");
class AddExchangeConnectionDto {
}
exports.AddExchangeConnectionDto = AddExchangeConnectionDto;
__decorate([
    (0, class_validator_1.IsEnum)(exchange_connection_entity_1.ExchangeName),
    __metadata("design:type", String)
], AddExchangeConnectionDto.prototype, "exchangeName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddExchangeConnectionDto.prototype, "connectionName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddExchangeConnectionDto.prototype, "apiKey", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddExchangeConnectionDto.prototype, "apiSecret", void 0);
class UpdateExchangeConnectionDto {
}
exports.UpdateExchangeConnectionDto = UpdateExchangeConnectionDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateExchangeConnectionDto.prototype, "connectionName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateExchangeConnectionDto.prototype, "apiKey", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateExchangeConnectionDto.prototype, "apiSecret", void 0);
class ExchangeConnectionResponseDto {
}
exports.ExchangeConnectionResponseDto = ExchangeConnectionResponseDto;
class AddWidgetDto {
}
exports.AddWidgetDto = AddWidgetDto;
__decorate([
    (0, class_validator_1.IsEnum)([
        'orderbook',
        'trades',
        'chart',
        'orderpanel',
        'orders',
    ]),
    __metadata("design:type", String)
], AddWidgetDto.prototype, "widgetType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AddWidgetDto.prototype, "exchangeConnectionId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddWidgetDto.prototype, "symbol", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AddWidgetDto.prototype, "positionX", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AddWidgetDto.prototype, "positionY", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AddWidgetDto.prototype, "width", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AddWidgetDto.prototype, "height", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], AddWidgetDto.prototype, "settings", void 0);
class UpdateWidgetDto {
}
exports.UpdateWidgetDto = UpdateWidgetDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateWidgetDto.prototype, "positionX", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateWidgetDto.prototype, "positionY", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateWidgetDto.prototype, "width", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateWidgetDto.prototype, "height", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateWidgetDto.prototype, "settings", void 0);
class ExchangeInfoDto {
}
exports.ExchangeInfoDto = ExchangeInfoDto;
exports.SUPPORTED_EXCHANGES = [
    { id: 'binance', name: 'binance', label: 'Binance' },
    { id: 'bybit', name: 'bybit', label: 'Bybit' },
    { id: 'okx', name: 'okx', label: 'OKX' },
    { id: 'kucoin', name: 'kucoin', label: 'KuCoin' },
];
//# sourceMappingURL=exchange.dto.js.map