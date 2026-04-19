import { create } from 'zustand';
import { exchangesApi, ExchangeInfo } from '../api/exchanges';

export interface ExchangeConnection {
  id: string;
  exchangeName: string;
  connectionName: string;
  isActive: boolean;
  status: string;
  lastVerifiedAt: string | null;
  errorMessage: string | null;
  createdAt: string;
}

export interface Widget {
  id: string;
  widgetType: 'orderbook' | 'trades' | 'chart' | 'orderpanel' | 'orders';
  exchangeConnectionId: string | null;
  symbol: string;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  settings: Record<string, any>;
}

interface ExchangeState {
  exchanges: ExchangeInfo[];
  connections: ExchangeConnection[];
  widgets: Widget[];
  isLoading: boolean;
  error: string | null;
  
  fetchExchanges: () => Promise<void>;
  fetchConnections: () => Promise<void>;
  addConnection: (data: { exchangeName: string; connectionName: string; apiKey: string; apiSecret: string }) => Promise<void>;
  deleteConnection: (id: string) => Promise<void>;
  
  fetchWidgets: () => Promise<void>;
  addWidget: (data: { widgetType: string; exchangeConnectionId?: string; symbol: string }) => Promise<void>;
  updateWidget: (id: string, data: Partial<Widget>) => Promise<void>;
  deleteWidget: (id: string) => Promise<void>;
}

export const useExchangeStore = create<ExchangeState>((set, get) => ({
  exchanges: [],
  connections: [],
  widgets: [],
  isLoading: false,
  error: null,

  fetchExchanges: async () => {
    try {
      const exchanges = await exchangesApi.getExchanges();
      set({ exchanges });
    } catch (error: any) {
      console.error('Failed to fetch exchanges:', error);
    }
  },

  fetchConnections: async () => {
    set({ isLoading: true });
    try {
      const connections = await exchangesApi.getConnections();
      set({ connections, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  addConnection: async (data) => {
    set({ isLoading: true });
    try {
      await exchangesApi.addConnection(data);
      await get().fetchConnections();
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  deleteConnection: async (id) => {
    set({ isLoading: true });
    try {
      await exchangesApi.deleteConnection(id);
      await get().fetchConnections();
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  fetchWidgets: async () => {
    set({ isLoading: true });
    try {
      const widgets = await exchangesApi.getWidgets();
      set({ widgets, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  addWidget: async (data) => {
    set({ isLoading: true });
    try {
      await exchangesApi.addWidget(data);
      await get().fetchWidgets();
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateWidget: async (id, data) => {
    try {
      await exchangesApi.updateWidget(id, data);
      await get().fetchWidgets();
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteWidget: async (id) => {
    try {
      await exchangesApi.deleteWidget(id);
      await get().fetchWidgets();
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
}));
