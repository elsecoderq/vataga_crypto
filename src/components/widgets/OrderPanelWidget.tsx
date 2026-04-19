import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { exchangesApi } from '../../api/exchanges';

interface OrderPanelWidgetProps {
  connectionId: string;
  symbol: string;
}

export default function OrderPanelWidget({ connectionId, symbol }: OrderPanelWidgetProps) {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('limit');
  const [price, setPrice] = useState('');
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async () => {
    if (!price || !amount) {
      setMessage({ type: 'error', text: 'Пожалуйста, заполните все поля' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      await exchangesApi.createOrder(connectionId, {
        symbol,
        side,
        type: orderType,
        amount: parseFloat(amount),
        price: orderType === 'limit' ? parseFloat(price) : undefined,
      });
      setMessage({ type: 'success', text: 'Ордер успешно размещен!' });
      setPrice('');
      setAmount('');
    } catch (err: any) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Ошибка размещения ордера' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="subtitle2" gutterBottom>
        Создание ордера
      </Typography>

      <ToggleButtonGroup
        value={side}
        exclusive
        onChange={(_, v) => v && setSide(v)}
        fullWidth
        size="small"
        sx={{ mb: 2 }}
      >
        <ToggleButton value="buy" sx={{ 
          bgcolor: side === 'buy' ? 'success.main' : 'transparent',
          color: side === 'buy' ? 'white' : 'success.main',
          '&:hover': { bgcolor: side === 'buy' ? 'success.dark' : 'rgba(0,212,170,0.1)' }
        }}>
          BUY
        </ToggleButton>
        <ToggleButton value="sell" sx={{ 
          bgcolor: side === 'sell' ? 'error.main' : 'transparent',
          color: side === 'sell' ? 'white' : 'error.main',
          '&:hover': { bgcolor: side === 'sell' ? 'error.dark' : 'rgba(255,59,59,0.1)' }
        }}>
          SELL
        </ToggleButton>
      </ToggleButtonGroup>

      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Тип ордера</InputLabel>
        <Select
          value={orderType}
          onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
          label="Тип ордера"
        >
          <MenuItem value="limit">Limit</MenuItem>
          <MenuItem value="market">Market</MenuItem>
        </Select>
      </FormControl>

      {orderType === 'limit' && (
        <TextField
          fullWidth
          size="small"
          label="Цена"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          sx={{ mb: 2 }}
        />
      )}

      <TextField
        fullWidth
        size="small"
        label="Количество"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        sx={{ mb: 2 }}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={handleSubmit}
        disabled={isSubmitting}
        sx={{
          bgcolor: side === 'buy' ? 'success.main' : 'error.main',
          '&:hover': { bgcolor: side === 'buy' ? 'success.dark' : 'error.dark' },
        }}
      >
        {isSubmitting ? 'Отправка...' : `${side === 'buy' ? 'КУПИТЬ' : 'ПРОДАТЬ'} ${symbol}`}
      </Button>

      {message && (
        <Typography
          variant="caption"
          sx={{ mt: 1, color: message.type === 'success' ? 'success.main' : 'error.main' }}
        >
          {message.text}
        </Typography>
      )}
    </Box>
  );
}
