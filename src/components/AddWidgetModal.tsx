import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  FormHelperText,
} from '@mui/material';
import { Add, CurrencyBitcoin } from '@mui/icons-material';
import { useExchangeStore } from '../store/exchangeStore';

interface AddWidgetModalProps {
  open: boolean;
  onClose: () => void;
  widgetType: string;
}

const defaultSymbols = [
  'BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT',
  'ADAUSDT', 'DOGEUSDT', 'MATICUSDT', 'LTCUSDT', 'AVAXUSDT',
];

// Fallback list in case API is not available
const defaultExchangeOptions = [
  { id: 'binance', name: 'binance', label: 'Binance' },
  { id: 'bybit', name: 'bybit', label: 'Bybit' },
  { id: 'okx', name: 'okx', label: 'OKX' },
  { id: 'kucoin', name: 'kucoin', label: 'KuCoin' },
];

export default function AddWidgetModal({ open, onClose, widgetType }: AddWidgetModalProps) {
  const { exchanges, connections, fetchExchanges, fetchConnections, addWidget } = useExchangeStore();
  const [selectedExchange, setSelectedExchange] = useState<string>('');
  const [symbol, setSymbol] = useState<string>('');
  const [customSymbol, setCustomSymbol] = useState<string>('');
  const [useCustomSymbol, setUseCustomSymbol] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchConnections();
    fetchExchanges();
  }, [fetchConnections, fetchExchanges]);

  // Reset form when modal opens or connections change
  useEffect(() => {
    if (open && connections.length > 0) {
      // Find first connected or active connection, otherwise use first available
      const connected = connections.find((c) => c.isActive && c.status === 'connected');
      setSelectedExchange(connected?.id || connections[0].id);
    } else if (open && exchanges.length > 0) {
      // No connections yet, allow selecting from available exchanges
      setSelectedExchange('');
    }
  }, [open, connections, exchanges]);

  const handleSubmit = async () => {
    if (!selectedExchange) {
      setError('Пожалуйста, выберите биржу');
      return;
    }

    const finalSymbol = useCustomSymbol ? customSymbol.toUpperCase() : symbol;
    if (!finalSymbol) {
      setError('Пожалуйста, выберите или введите торговую пару');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await addWidget({
        widgetType,
        exchangeConnectionId: selectedExchange,
        symbol: finalSymbol,
      });
      handleClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при добавлении виджета');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedExchange('');
    setSymbol('');
    setCustomSymbol('');
    setUseCustomSymbol(false);
    setError(null);
    onClose();
  };

  // Show all connections (not just active ones) to allow user to see their exchanges
  // If no connections exist, show message to add one first
  const availableConnections = connections;
  const hasConnections = connections.length > 0;

  const widgetNames: Record<string, string> = {
    orderbook: 'Стакан ордеров',
    trades: 'Лента сделок',
    chart: 'График',
    orderpanel: 'Панель ордеров',
    orders: 'Список ордеров',
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Add sx={{ color: 'primary.main' }} />
          Добавить виджет: {widgetNames[widgetType] || widgetType}
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
          {/* Exchange Selection */}
          <FormControl fullWidth error={!selectedExchange && !!error}>
            <InputLabel>Биржа</InputLabel>
            <Select
              value={selectedExchange}
              onChange={(e) => setSelectedExchange(e.target.value)}
              label="Биржа"
              disabled={isSubmitting}
            >
              {availableConnections.map((conn) => (
                <MenuItem key={conn.id} value={conn.id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CurrencyBitcoin sx={{ color: 'primary.main', fontSize: 20 }} />
                    {conn.connectionName} ({conn.exchangeName})
                    {conn.status !== 'connected' && (
                      <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                        ({conn.status === 'error' ? 'ошибка' : 'не подключено'})
                      </Typography>
                    )}
                  </Box>
                </MenuItem>
              ))}
            </Select>
            {!selectedExchange && (
              <FormHelperText>Выберите подключенную биржу</FormHelperText>
            )}
          </FormControl>

          {/* Symbol Selection */}
          <Box>
            <FormControl fullWidth>
              <InputLabel>Торговая пара</InputLabel>
              <Select
                value={useCustomSymbol ? '' : symbol}
                onChange={(e) => {
                  setSymbol(e.target.value);
                  setUseCustomSymbol(false);
                }}
                label="Торговая пара"
                disabled={isSubmitting || useCustomSymbol}
              >
                {defaultSymbols.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button
              size="small"
              onClick={() => {
                setUseCustomSymbol(!useCustomSymbol);
                if (useCustomSymbol) {
                  setSymbol('');
                } else {
                  setCustomSymbol('');
                }
              }}
              sx={{ mt: 1 }}
            >
              {useCustomSymbol ? 'Выбрать из списка' : 'Ввести вручную'}
            </Button>

            {useCustomSymbol && (
              <TextField
                fullWidth
                label="Своя пара (например, BTC/USDT)"
                value={customSymbol}
                onChange={(e) => setCustomSymbol(e.target.value.toUpperCase())}
                placeholder="BTCUSDT"
                sx={{ mt: 2 }}
                disabled={isSubmitting}
              />
            )}
          </Box>

          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Отмена
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting || availableConnections.length === 0}
        >
          {isSubmitting ? 'Добавление...' : 'Добавить'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
