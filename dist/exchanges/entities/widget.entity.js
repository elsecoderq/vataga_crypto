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
exports.Widget = exports.WidgetType = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../users/entities/user.entity");
const exchange_connection_entity_1 = require("./exchange-connection.entity");
var WidgetType;
(function (WidgetType) {
    WidgetType["ORDER_BOOK"] = "orderbook";
    WidgetType["TIME_AND_SALES"] = "trades";
    WidgetType["CHART"] = "chart";
    WidgetType["ORDER_PANEL"] = "orderpanel";
    WidgetType["ORDERS_LIST"] = "orders";
})(WidgetType || (exports.WidgetType = WidgetType = {}));
let Widget = class Widget {
};
exports.Widget = Widget;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Widget.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", String)
], Widget.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'widget_type', length: 50 }),
    __metadata("design:type", String)
], Widget.prototype, "widgetType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'exchange_connection_id', nullable: true }),
    __metadata("design:type", String)
], Widget.prototype, "exchangeConnectionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50 }),
    __metadata("design:type", String)
], Widget.prototype, "symbol", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'position_x', default: 0 }),
    __metadata("design:type", Number)
], Widget.prototype, "positionX", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'position_y', default: 0 }),
    __metadata("design:type", Number)
], Widget.prototype, "positionY", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 400 }),
    __metadata("design:type", Number)
], Widget.prototype, "width", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 300 }),
    __metadata("design:type", Number)
], Widget.prototype, "height", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', default: '{}' }),
    __metadata("design:type", Object)
], Widget.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Widget.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Widget.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], Widget.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exchange_connection_entity_1.ExchangeConnection, (connection) => connection.widgets, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'exchange_connection_id' }),
    __metadata("design:type", exchange_connection_entity_1.ExchangeConnection)
], Widget.prototype, "exchangeConnection", void 0);
exports.Widget = Widget = __decorate([
    (0, typeorm_1.Entity)('widgets')
], Widget);
//# sourceMappingURL=widget.entity.js.map