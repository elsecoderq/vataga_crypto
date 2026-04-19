import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { exchangesApi } from '../../api/exchanges';

interface OrderBookWidgetProps {
  connectionId: string;
  symbol: string;
}

interface OrderBookData {
  asks: [string, string][];
  bids: [string, string][];
}

export default function OrderBookWidget({ connectionId, symbol }: OrderBookWidgetProps) {
  const [data, setData] = useState<OrderBookData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let interval: NodeJS.Timeout;

    const fetchOrderBook = async () => {
      try {
        const result = await exchangesApi.getOrderBook(connectionId, symbol);
        if (mounted) {
          setData(result);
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

    fetchOrderBook();
    interval = setInterval(fetchOrderBook, 2000);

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

  if (!data) return null;

  const maxVolume = Math.max(
    ...data.asks.slice(0, 10).map(([, vol]) => parseFloat(vol)),
    ...data.bids.slice(0, 10).map(([, vol]) => parseFloat(vol))
  );

  return (
    <Box sx={{ height: '100%', overflow: 'auto', fontSize: '12px' }}>
      {/* Asks (Sells) - reversed to show lowest ask at bottom */}
      <Box sx={{ mb: 1 }}>
        {data.asks.slice(0, 10).reverse().map(([price, volume], i) => (
          <Box
            key={`ask-${i}`}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              px: 1,
              bgcolor: 'rgba(255, 59, 59, 0.1)',
              background: `linear-gradient(to left, rgba(255, 59, 59, ${parseFloat(volume) / maxVolume * 0.3}) 0%, transparent ${parseFloat(volume) / maxVolume * 100}%)`,
            }}
          >
            <Typography color="error" sx={{ fontFamily: 'monospace' }}>
              {parseFloat(price).toFixed(2)}
            </Typography>
            <Typography sx={{ fontFamily: 'monospace' }}>
              {parseFloat(volume).toFixed(4)}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Spread */}
      <Box sx={{ py: 0.5, textAlign: 'center', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary">
          Spread: {data.asks[0] && data.bids[0] ? (parseFloat(data.asks[0][0]) - parseFloat(data.bids[0][0])).toFixed(2) : '-'}
        </Typography>
      </Box>

      {/* Bids (Buys) */}
      <Box sx={{ mt: 1 }}>
        {data.bids.slice(0, 10).map(([price, volume], i) => (
          <Box
            key={`bid-${i}`}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              px: 1,
              bgcolor: 'rgba(0, 212, 170, 0.1)',
              background: `linear-gradient(to left, rgba(0, 212, 170, ${parseFloat(volume) / maxVolume * 0.3}) 0%, transparent ${parseFloat(volume) / maxVolume * 100}%)`,
            }}
          >
            <Typography color="success" sx={{ fontFamily: 'monospace' }}>
              {parseFloat(price).toFixed(2)}
            </Typography>
            <Typography sx={{ fontFamily: 'monospace' }}>
              {parseFloat(volume).toFixed(4)}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
