import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { exchangesApi } from '../../api/exchanges';

interface TradesWidgetProps {
  connectionId: string;
  symbol: string;
}

interface Trade {
  id: string;
  price: string;
  amount: string;
  side: string;
  timestamp: number;
}

export default function TradesWidget({ connectionId, symbol }: TradesWidgetProps) {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let interval: NodeJS.Timeout;

    const fetchTrades = async () => {
      try {
        const result = await exchangesApi.getTrades(connectionId, symbol);
        if (mounted) {
          setTrades(result.slice(0, 20));
          setError(null);
        }
      } catch (err: any) {
        if (mounted) {
          setError(err.message);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchTrades();
    interval = setInterval(fetchTrades, 3000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [connectionId, symbol]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <CircularProgress size={24} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Typography color="error" variant="body2">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', overflow: 'auto', fontSize: '12px' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 1, py: 0.5, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary">Цена</Typography>
        <Typography variant="caption" color="text.secondary">Количество</Typography>
        <Typography variant="caption" color="text.secondary">Время</Typography>
      </Box>
      
      {trades.map((trade, i) => (
        <Box
          key={trade.id || i}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            px: 1,
            py: 0.5,
            bgcolor: trade.side === 'buy' ? 'rgba(0, 212, 170, 0.05)' : 'rgba(255, 59, 59, 0.05)',
          }}
        >
          <Typography
            color={trade.side === 'buy' ? 'success' : 'error'}
            sx={{ fontFamily: 'monospace', fontWeight: 500 }}
          >
            {parseFloat(trade.price).toFixed(2)}
          </Typography>
          <Typography sx={{ fontFamily: 'monospace' }}>
            {parseFloat(trade.amount).toFixed(4)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(trade.timestamp).toLocaleTimeString()}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
