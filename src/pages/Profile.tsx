import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Add, Delete, CheckCircle, Error as ErrorIcon } from '@mui/icons-material';
import { useExchangeStore } from '../store/exchangeStore';

// Fallback list in case API is not available
const defaultExchangeOptions = [
  { id: 'binance', name: 'binance', label: 'Binance' },
  { id: 'bybit', name: 'bybit', label: 'Bybit' },
  { id: 'okx', name: 'okx', label: 'OKX' },
  { id: 'kucoin', name: 'kucoin', label: 'KuCoin' },
];

export default function Profile() {
  const { connections, fetchConnections, addConnection, deleteConnection } = useExchangeStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    exchangeName: 'binance',
    connectionName: '',
    apiKey: '',
    apiSecret: '',
  });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchConnections();
  }, [fetchConnections]);

  const handleSubmit = async () => {
    if (!formData.connectionName || !formData.apiKey || !formData.apiSecret) {
      setSubmitError('Пожалуйста, заполните все поля');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await addConnection(formData);
      setModalOpen(false);
      setFormData({
        exchangeName: 'binance',
        connectionName: '',
        apiKey: '',
        apiSecret: '',
      });
    } catch (err: any) {
      setSubmitError(err.response?.data?.message || 'Ошибка при добавлении подключения');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Вы уверены, что хотите удалить это подключение?')) {
      await deleteConnection(id);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Профиль и подключения
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Подключения бирж
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setModalOpen(true)}
          >
            Добавить подключение
          </Button>
        </Box>

        {connections.length === 0 ? (
          <Typography color="text.secondary">
            У вас пока нет подключенных бирж. Добавьте API-ключи для начала работы.
          </Typography>
        ) : (
          <List>
            {connections.map((conn) => (
              <ListItem key={conn.id} divider>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {conn.connectionName}
                      <Chip
                        size="small"
                        label={conn.exchangeName}
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                  }
                  secondary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      {conn.status === 'connected' ? (
                        <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                      ) : (
                        <ErrorIcon sx={{ fontSize: 16, color: 'error.main' }} />
                      )}
                      {conn.status === 'connected' ? 'Подключено' : conn.errorMessage || 'Ошибка'}
                      {conn.lastVerifiedAt && (
                        <Typography variant="caption" color="text.secondary">
                          • Проверено: {new Date(conn.lastVerifiedAt).toLocaleString()}
                        </Typography>
                      )}
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" onClick={() => handleDelete(conn.id)}>
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Добавить подключение биржи</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              fullWidth
              label="Название подключения"
              value={formData.connectionName}
              onChange={(e) => setFormData({ ...formData, connectionName: e.target.value })}
              placeholder="Мой Binance аккаунт"
            />

            <FormControl fullWidth>
              <InputLabel>Биржа</InputLabel>
              <Select
                value={formData.exchangeName}
                onChange={(e) => setFormData({ ...formData, exchangeName: e.target.value })}
                label="Биржа"
              >
                {defaultExchangeOptions.map((opt) => (
                  <MenuItem key={opt.id} value={opt.name}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="API Key"
              value={formData.apiKey}
              onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
            />

            <TextField
              fullWidth
              label="API Secret"
              type="password"
              value={formData.apiSecret}
              onChange={(e) => setFormData({ ...formData, apiSecret: e.target.value })}
            />

            {submitError && (
              <Alert severity="error">{submitError}</Alert>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setModalOpen(false)} disabled={isSubmitting}>
            Отмена
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? <CircularProgress size={24} /> : 'Добавить'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
