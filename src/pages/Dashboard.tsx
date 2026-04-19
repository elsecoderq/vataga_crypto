import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Menu,
  MenuItem,
  IconButton,
  Paper,
  Tooltip,
} from '@mui/material';
import {
  Add,
  BarChart,
  TableChart,
  ShowChart,
  SwapHoriz,
  List,
  Delete,
} from '@mui/icons-material';
import { useExchangeStore } from '../store/exchangeStore';
import AddWidgetModal from '../components/AddWidgetModal';
import OrderBookWidget from '../components/widgets/OrderBookWidget';
import TradesWidget from '../components/widgets/TradesWidget';
import ChartWidget from '../components/widgets/ChartWidget';
import OrderPanelWidget from '../components/widgets/OrderPanelWidget';
import OrdersWidget from '../components/widgets/OrdersWidget';

export default function Dashboard() {
  const navigate = useNavigate();
  const { widgets, connections, fetchWidgets, fetchConnections, fetchExchanges, deleteWidget } = useExchangeStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedWidgetType, setSelectedWidgetType] = useState<string>('');

  useEffect(() => {
    fetchWidgets();
    fetchConnections();
    fetchExchanges();
  }, [fetchWidgets, fetchConnections, fetchExchanges]);

  const handleAddWidget = (type: string) => {
    setSelectedWidgetType(type);
    setAnchorEl(null);
    setModalOpen(true);
  };

  const handleDeleteWidget = async (id: string) => {
    await deleteWidget(id);
  };

  const renderWidget = (widget: any) => {
    const connection = connections.find((c) => c.id === widget.exchangeConnectionId);
    const exchangeName = connection?.exchangeName || 'Unknown';

    const widgetHeader = (
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, bgcolor: 'rgba(0,0,0,0.2)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ textTransform: 'uppercase' }}>
            {widget.symbol}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {exchangeName}
          </Typography>
        </Box>
        <Tooltip title="Удалить">
          <IconButton size="small" onClick={() => handleDeleteWidget(widget.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );

    const content = (child: React.ReactNode) => (
      <Paper
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {widgetHeader}
        <Box sx={{ flexGrow: 1, overflow: 'auto' }}>{child}</Box>
      </Paper>
    );

    switch (widget.widgetType) {
      case 'orderbook':
        return content(<OrderBookWidget connectionId={widget.exchangeConnectionId} symbol={widget.symbol} />);
      case 'trades':
        return content(<TradesWidget connectionId={widget.exchangeConnectionId} symbol={widget.symbol} />);
      case 'chart':
        return content(<ChartWidget connectionId={widget.exchangeConnectionId} symbol={widget.symbol} />);
      case 'orderpanel':
        return content(<OrderPanelWidget connectionId={widget.exchangeConnectionId} symbol={widget.symbol} />);
      case 'orders':
        return content(<OrdersWidget connectionId={widget.exchangeConnectionId} symbol={widget.symbol} />);
      default:
        return content(<Typography>Unknown widget type</Typography>);
    }
  };

  const widgetTypes = [
    { type: 'orderbook', label: 'Стакан ордеров', icon: <TableChart /> },
    { type: 'trades', label: 'Лента сделок', icon: <List /> },
    { type: 'chart', label: 'График', icon: <BarChart /> },
    { type: 'orderpanel', label: 'Панель ордеров', icon: <SwapHoriz /> },
    { type: 'orders', label: 'Список ордеров', icon: <ShowChart /> },
  ];

  const hasConnections = connections.length > 0;

  return (
    <Box sx={{ height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Торговый дашборд</Typography>
        
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={(e) => setAnchorEl(e.currentTarget)}
          disabled={!hasConnections}
        >
          Добавить виджет
        </Button>
      </Box>

      {!hasConnections ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Добро пожаловать в CryptoFlow!
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Чтобы начать работу, подключите биржу в разделе Профиль.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 2 }}>
            <Button variant="contained" onClick={() => navigate('/app/profile')}>
              Перейти в Профиль
            </Button>
            <Button variant="outlined" onClick={() => navigate('/')}>
              На главную
            </Button>
          </Box>
        </Paper>
      ) : widgets.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Ваш дашборд пуст
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Нажмите "Добавить виджет" чтобы начать настройку рабочего пространства.
          </Typography>
        </Paper>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
            gap: 2,
          }}
        >
          {widgets.map((widget) => (
            <Box key={widget.id} sx={{ height: 350 }}>
              {renderWidget(widget)}
            </Box>
          ))}
        </Box>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {widgetTypes.map((wt) => (
          <MenuItem key={wt.type} onClick={() => handleAddWidget(wt.type)}>
            {wt.icon}
            <Typography sx={{ ml: 1 }}>{wt.label}</Typography>
          </MenuItem>
        ))}
      </Menu>

      <AddWidgetModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        widgetType={selectedWidgetType}
      />
    </Box>
  );
}
