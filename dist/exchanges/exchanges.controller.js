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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangesController = void 0;
const common_1 = require("@nestjs/common");
const exchanges_service_1 = require("./exchanges.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const exchange_dto_1 = require("./dto/exchange.dto");
let ExchangesController = class ExchangesController {
    constructor(exchangesService) {
        this.exchangesService = exchangesService;
    }
    async addConnection(req, dto) {
        return this.exchangesService.addConnection(req.user.sub, dto);
    }
    async getConnections(req) {
        return this.exchangesService.getConnections(req.user.sub);
    }
    async getExchanges() {
        return this.exchangesService.getExchanges();
    }
    async getConnection(req, id) {
        return this.exchangesService.getConnection(req.user.sub, id);
    }
    async updateConnection(req, id, dto) {
        return this.exchangesService.updateConnection(req.user.sub, id, dto);
    }
    async deleteConnection(req, id) {
        return this.exchangesService.deleteConnection(req.user.sub, id);
    }
    async addWidget(req, dto) {
        return this.exchangesService.addWidget(req.user.sub, dto);
    }
    async getWidgets(req) {
        return this.exchangesService.getWidgets(req.user.sub);
    }
    async updateWidget(req, id, dto) {
        return this.exchangesService.updateWidget(req.user.sub, id, dto);
    }
    async deleteWidget(req, id) {
        return this.exchangesService.deleteWidget(req.user.sub, id);
    }
    async getOrderBook(req, connectionId, symbol) {
        return this.exchangesService.getOrderBook(connectionId, symbol);
    }
    async getTrades(req, connectionId, symbol) {
        return this.exchangesService.getTrades(connectionId, symbol);
    }
    async getTicker(req, connectionId, symbol) {
        return this.exchangesService.getTicker(connectionId, symbol);
    }
    async createOrder(req, connectionId, body) {
        return this.exchangesService.createOrder(connectionId, body.symbol, body.side, body.type, body.amount, body.price);
    }
    async getOpenOrders(req, connectionId, symbol) {
        return this.exchangesService.getOpenOrders(connectionId, symbol);
    }
    async cancelOrder(req, connectionId, orderId, body) {
        return this.exchangesService.cancelOrder(connectionId, orderId, body.symbol);
    }
};
exports.ExchangesController = ExchangesController;
__decorate([
    (0, common_1.Post)('connections'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, exchange_dto_1.AddExchangeConnectionDto]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "addConnection", null);
__decorate([
    (0, common_1.Get)('connections'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getConnections", null);
__decorate([
    (0, common_1.Get)('exchanges'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getExchanges", null);
__decorate([
    (0, common_1.Get)('connections/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getConnection", null);
__decorate([
    (0, common_1.Put)('connections/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, exchange_dto_1.UpdateExchangeConnectionDto]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "updateConnection", null);
__decorate([
    (0, common_1.Delete)('connections/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "deleteConnection", null);
__decorate([
    (0, common_1.Post)('widgets'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, exchange_dto_1.AddWidgetDto]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "addWidget", null);
__decorate([
    (0, common_1.Get)('widgets'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getWidgets", null);
__decorate([
    (0, common_1.Put)('widgets/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, exchange_dto_1.UpdateWidgetDto]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "updateWidget", null);
__decorate([
    (0, common_1.Delete)('widgets/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "deleteWidget", null);
__decorate([
    (0, common_1.Get)(':connectionId/orderbook/:symbol'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Param)('symbol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getOrderBook", null);
__decorate([
    (0, common_1.Get)(':connectionId/trades/:symbol'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Param)('symbol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getTrades", null);
__decorate([
    (0, common_1.Get)(':connectionId/ticker/:symbol'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Param)('symbol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getTicker", null);
__decorate([
    (0, common_1.Post)(':connectionId/orders'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Get)(':connectionId/orders/:symbol'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Param)('symbol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "getOpenOrders", null);
__decorate([
    (0, common_1.Delete)(':connectionId/orders/:orderId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('connectionId')),
    __param(2, (0, common_1.Param)('orderId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", Promise)
], ExchangesController.prototype, "cancelOrder", null);
exports.ExchangesController = ExchangesController = __decorate([
    (0, common_1.Controller)('exchanges'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [exchanges_service_1.ExchangesService])
], ExchangesController);
//# sourceMappingURL=exchanges.controller.js.map