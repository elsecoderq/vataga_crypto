import { fetchApi } from './base';
import { ExchangeConnection, Widget } from '../store/exchangeStore';

export interface ExchangeInfo {
  id: string;
  name: string;
  label: string;
}

export const exchangesApi = {
  // Get list of supported exchanges
  getExchanges: () =>
    fetchApi<ExchangeInfo[]>('/exchanges/exchanges'),

  // Connections
  getConnections: () => 
    fetchApi<ExchangeConnection[]>('/exchanges/connections'),

  addConnection: (data: { exchangeName: string; connectionName: string; apiKey: string; apiSecret: string }) => 
    fetchApi<ExchangeConnection>('/exchanges/connections', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateConnection: (id: string, data: any) => 
    fetchApi<ExchangeConnection>(`/exchanges/connections/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteConnection: (id: string) => 
    fetchApi<void>(`/exchanges/connections/${id}`, {
      method: 'DELETE',
    }),

  // Widgets
  getWidgets: () => 
    fetchApi<Widget[]>('/exchanges/widgets'),

  addWidget: (data: { widgetType: string; exchangeConnectionId?: string; symbol: string }) => 
    fetchApi<Widget>('/exchanges/widgets', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateWidget: (id: string, data: Partial<Widget>) => 
    fetchApi<Widget>(`/exchanges/widgets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteWidget: (id: string) => 
    fetchApi<void>(`/exchanges/widgets/${id}`, {
      method: 'DELETE',
    }),

  // Market Data
  getOrderBook: (connectionId: string, symbol: string) => 
    fetchApi<any>(`/exchanges/${connectionId}/orderbook/${symbol}`),

  getTrades: (connectionId: string, symbol: string) => 
    fetchApi<any[]>(`/exchanges/${connectionId}/trades/${symbol}`),

  getTicker: (connectionId: string, symbol: string) => 
    fetchApi<any>(`/exchanges/${connectionId}/ticker/${symbol}`),

  // Trading
  createOrder: (connectionId: string, data: { symbol: string; side: 'buy' | 'sell'; type: 'market' | 'limit'; amount: number; price?: number }) => 
    fetchApi<any>(`/exchanges/${connectionId}/orders`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getOpenOrders: (connectionId: string, symbol: string) => 
    fetchApi<any[]>(`/exchanges/${connectionId}/orders/${symbol}`),

  cancelOrder: (connectionId: string, orderId: string, symbol: string) => 
    fetchApi<any>(`/exchanges/${connectionId}/orders/${orderId}`, {
      method: 'DELETE',
      body: JSON.stringify({ symbol }),
    }),
};
