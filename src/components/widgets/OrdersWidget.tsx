import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, IconButton, Chip } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { exchangesApi } from '../../api/exchanges';

interface OrdersWidgetProps {
  connectionId: string;
  symbol: string;
}

interface Order {
  id: string;
  side: string;
  type: string;
  price: string;
  amount: string;
  filled: string;
  status: string;
  timestamp: number;
}

export default function OrdersWidget({ connectionId, symbol }: OrdersWidgetProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let interval: NodeJS.Timeout;

    const fetchOrders = async () => {
      try {
        const result = await exchangesApi.getOpenOrders(connectionId, symbol);
        if (mounted) {
          setOrders(result);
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

    fetchOrders();
    interval = setInterval(fetchOrders, 5000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [connectionId, symbol]);

  const handleCancel = async (orderId: string) => {
    try {
      await exchangesApi.cancelOrder(connectionId, orderId, symbol);
      setOrders(orders.filter(o => o.id !== orderId));
    } catch (err: any) {
      setError(err.message);
    }
  };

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

  if (orders.length === 0) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Typography color="text.secondary">Нет открытых ордеров</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', overflow: 'auto', fontSize: '12px' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 1, py: 0.5, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary">Тип</Typography>
        <Typography variant="caption" color="text.secondary">Цена</Typography>
        <Typography variant="caption" color="text.secondary">Кол-во</Typography>
        <Typography variant="caption" color="text.secondary"></Typography>
      </Box>
      
      {orders.map((order, i) => (
        <Box
          key={order.id || i}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: 1,
            py: 0.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Chip
            size="small"
            label={order.side.toUpperCase()}
            color={order.side === 'buy' ? 'success' : 'error'}
            sx={{ fontSize: '10px', height: 20 }}
          />
          <Typography sx={{ fontFamily: 'monospace' }}>
            {parseFloat(order.price).toFixed(2)}
          </Typography>
          <Typography sx={{ fontFamily: 'monospace' }}>
            {parseFloat(order.amount).toFixed(4)}
          </Typography>
          <IconButton size="small" onClick={() => handleCancel(order.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      ))}
    </Box>
  );
}
