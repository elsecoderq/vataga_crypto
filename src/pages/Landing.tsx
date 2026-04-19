import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  MenuItem,
  Paper,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Alert,
  CircularProgress,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import {
  ExpandMore,
  TrendingUp,
  Security,
  Speed,
  Api,
  Support,
  CheckCircle,
  Error as ErrorIcon,
  KeyboardArrowDown,
  Close,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useExchangeStore } from '../store/exchangeStore';

interface FAQItem {
  question: string;
  answer: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Как подключить API-ключи от биржи?',
    answer: 'Перейдите в раздел "Подключение" на главной странице, выберите вашу биржу из списка, введите название подключения, API Key и API Secret. Нажмите "Проверить подключение" для верификации.',
  },
  {
    question: 'Безопасно ли хранить API-ключи на вашем сервисе?',
    answer: 'Да, мы используем шифрование AES-256 для хранения ваших API-ключей. Ключи никогда не передаются третьим лицам и хранятся в зашифрованном виде на наших серверах.',
  },
  {
    question: 'Какие биржи поддерживаются?',
    answer: 'Мы поддерживаем все основные криптовалютные биржи: Binance, Bybit, OKX, KuCoin и многие другие. Полный список доступен в разделе подключения.',
  },
  {
    question: 'Могу ли я торговать через интерфейс?',
    answer: 'Да, после подключения биржи вы получаете доступ к торговому терминалу с графиками, стакану ордеров, ленте сделок и возможностью размещать ордера.',
  },
  {
    question: 'Есть ли ограничения на использование?',
    answer: 'Мы предлагаем бесплатный тарифный план с базовыми функциями. Для профессиональных трейдеров доступны расширенные тарифы с дополнительными возможностями.',
  },
];

const features: Feature[] = [
  {
    icon: <TrendingUp sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Профессиональные графики',
    description: 'Доступ к продвинутым инструментам технического анализа с TradingView.',
  },
  {
    icon: <Security sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Безопасное хранение',
    description: 'Ваши API-ключи шифруются по стандарту AES-256 и никогда не передаются третьим лицам.',
  },
  {
    icon: <Speed sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Мгновенное исполнение',
    description: 'Высокоскоростное подключение к биржам обеспечивает минимальную задержку при торговле.',
  },
  {
    icon: <Api sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Мультибиржечность',
    description: 'Одновременное подключение к нескольким биржам в едином интерфейсе.',
  },
  {
    icon: <Support sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Круглосуточная поддержка',
    description: 'Наша команда поддержки готова помочь 24/7 через различные каналы связи.',
  },
  {
    icon: <CheckCircle sx={{ fontSize: 40, color: '#00d4aa' }} />,
    title: 'Верификация ключей',
    description: 'Автоматическая проверка валидности API-ключей при подключении.',
  },
];

const exchangeOptions = [
  { value: 'binance', label: 'Binance' },
  { value: 'bybit', label: 'Bybit' },
  { value: 'okx', label: 'OKX' },
  { value: 'kucoin', label: 'KuCoin' },
  { value: 'gate', label: 'Gate.io' },
  { value: 'huobi', label: 'Huobi' },
];

export default function Landing() {
  const navigate = useNavigate();
  const { connections, addConnection, fetchConnections } = useExchangeStore();
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | false>(false);
  const [formData, setFormData] = useState({
    exchangeName: 'binance',
    connectionName: '',
    apiKey: '',
    apiSecret: '',
  });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchConnections();
  }, [fetchConnections]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitAPI = async () => {
    if (!formData.connectionName || !formData.apiKey || !formData.apiSecret) {
      setSubmitError('Пожалуйста, заполните все поля');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      await addConnection(formData);
      setSubmitSuccess('Подключение успешно добавлено и проверено!');
      setFormData({
        exchangeName: 'binance',
        connectionName: '',
        apiKey: '',
        apiSecret: '',
      });
      setTimeout(() => {
        setApiModalOpen(false);
        setSubmitSuccess(null);
        navigate('/dashboard');
      }, 2000);
    } catch (err: any) {
      setSubmitError(err.response?.data?.message || 'Не удалось подключиться. Проверьте правильность API-ключей.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFAQChange = (panel: number) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedFAQ(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ bgcolor: '#0a0e17', minHeight: '100vh', color: '#fff' }}>
      {/* Navigation */}
      <Box
        component="nav"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          bgcolor: 'rgba(10, 14, 23, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #00d4aa 0%, #00a88a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              CryptoFlow
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
              <Button
                onClick={() => scrollToSection('about')}
                sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#00d4aa' } }}
              >
                О нас
              </Button>
              <Button
                onClick={() => scrollToSection('features')}
                sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#00d4aa' } }}
              >
                Возможности
              </Button>
              <Button
                onClick={() => scrollToSection('faq')}
                sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: '#00d4aa' } }}
              >
                FAQ
              </Button>
              <Button
                variant="contained"
                onClick={() => setApiModalOpen(true)}
                sx={{
                  bgcolor: '#00d4aa',
                  color: '#0a0e17',
                  fontWeight: 600,
                  px: 3,
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: '#00e6b8',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 20px rgba(0, 212, 170, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Подключить биржу
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <Button
                variant="contained"
                size="small"
                onClick={() => setApiModalOpen(true)}
                sx={{ bgcolor: '#00d4aa', color: '#0a0e17', minWidth: 'auto', px: 2 }}
              >
                Подкл.
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          pt: { xs: 12, md: 0 },
          pb: { xs: 8, md: 0 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Effects */}
        <Box
          sx={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'pulse 4s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
              '50%': { opacity: 0.8, transform: 'scale(1.1)' },
            },
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            right: '5%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,107,107,0.1) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'pulse 5s ease-in-out infinite reverse',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  animation: 'fadeInUp 0.8s ease-out',
                  '@keyframes fadeInUp': {
                    from: { opacity: 0, transform: 'translateY(30px)' },
                    to: { opacity: 1, transform: 'translateY(0)' },
                  },
                }}
              >
                <Chip
                  label="Профессиональный крипто-терминал"
                  sx={{
                    bgcolor: 'rgba(0,212,170,0.1)',
                    color: '#00d4aa',
                    fontWeight: 500,
                    mb: 3,
                    px: 1,
                  }}
                />
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    fontWeight: 800,
                    lineHeight: 1.1,
                    mb: 3,
                    letterSpacing: '-1px',
                  }}
                >
                  Торгуйте с{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(135deg, #00d4aa 0%, #00e6b8 50%, #00d4aa 100%)',
                      backgroundSize: '200% 200%',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'gradient 3s ease infinite',
                      '@keyframes gradient': {
                        '0%': { backgroundPosition: '0% 50%' },
                        '50%': { backgroundPosition: '100% 50%' },
                        '100%': { backgroundPosition: '0% 50%' },
                      },
                    }}
                  >
                    умом
                  </Box>
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'rgba(255,255,255,0.6)',
                    fontWeight: 400,
                    mb: 4,
                    lineHeight: 1.6,
                    fontSize: { xs: '1.1rem', md: '1.3rem' },
                  }}
                >
                  Единый интерфейс для управления торговлей на нескольких биржах.
                  Профессиональные инструменты, безопасное хранение ключей и мгновенный доступ к рынкам.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => setApiModalOpen(true)}
                    sx={{
                      bgcolor: '#00d4aa',
                      color: '#0a0e17',
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      borderRadius: 2,
                      '&:hover': {
                        bgcolor: '#00e6b8',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 30px rgba(0, 212, 170, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Начать торговлю
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => scrollToSection('features')}
                    sx={{
                      borderColor: 'rgba(255,255,255,0.2)',
                      color: '#fff',
                      fontWeight: 600,
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      borderRadius: 2,
                      '&:hover': {
                        borderColor: '#00d4aa',
                        bgcolor: 'rgba(0,212,170,0.1)',
                        transform: 'translateY(-3px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Узнать больше
                  </Button>
                </Box>

                {/* Stats */}
                <Box sx={{ display: 'flex', gap: 4, mt: 6, flexWrap: 'wrap' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#00d4aa' }}>5+</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>Бирж</Typography>
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#00d4aa' }}>50K+</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>Трейдеров</Typography>
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#00d4aa' }}>$1B+</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>Объём торгов</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  position: 'relative',
                  animation: 'fadeInRight 0.8s ease-out 0.3s both',
                  '@keyframes fadeInRight': {
                    from: { opacity: 0, transform: 'translateX(30px)' },
                    to: { opacity: 1, transform: 'translateX(0)' },
                  },
                }}
              >
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: 'rgba(19, 27, 46, 0.8)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 3,
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 2 }}>
                    Популярные пары
                  </Typography>
                  {[
                    { pair: 'BTC/USDT', price: '67,234.50', change: '+2.34%' },
                    { pair: 'ETH/USDT', price: '3,456.78', change: '+1.89%' },
                    { pair: 'SOL/USDT', price: '145.67', change: '+5.67%' },
                    { pair: 'XRP/USDT', price: '0.5234', change: '-0.45%' },
                  ].map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 1.5,
                        borderBottom: index < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontWeight: 600 }}>{item.pair}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontWeight: 600 }}>${item.price}</Typography>
                        <Typography
                          sx={{
                            fontSize: '0.85rem',
                            color: item.change.startsWith('+') ? '#00d4aa' : '#ff6b6b',
                          }}
                        >
                          {item.change}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>

        {/* Scroll Indicator */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
            animation: 'bounce 2s infinite',
            '@keyframes bounce': {
              '0%, 20%, 50%, 80%, 100%': { transform: 'translateX(-50%) translateY(0)' },
              '40%': { transform: 'translateX(-50%) translateY(-10px)' },
              '60%': { transform: 'translateX(-50%) translateY(-5px)' },
            },
          }}
        >
          <KeyboardArrowDown sx={{ fontSize: 40, color: 'rgba(255,255,255,0.3)' }} />
        </Box>
      </Box>

      {/* About Section */}
      <Box id="about" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#0d1220' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                mb: 3,
              }}
            >
              О платформе{' '}
              <Box component="span" sx={{ color: '#00d4aa' }}>
                CryptoFlow
              </Box>
            </Typography>
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.6)',
                maxWidth: 600,
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: 1.8,
              }}
            >
              Мы создали универсальную платформу для криптотрейдинга, которая объединяет
              лучшие инструменты и биржи в одном удобном интерфейсе. Безопасность,
              скорость и удобство — наши главные приоритеты.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                title: 'Единый аккаунт',
                description: 'Подключайте несколько бирж и управляйте всеми аккаунтами из одного места.',
              },
              {
                title: 'Передовые технологии',
                description: 'Используем последние разработки для максимальной скорости и надёжности.',
              },
              {
                title: 'Персональная поддержка',
                description: 'Каждый клиент получает индивидуальное внимание и помощь 24/7.',
              },
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: 'rgba(19, 27, 46, 0.5)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      borderColor: 'rgba(0,212,170,0.3)',
                      boxShadow: '0 10px 40px rgba(0,212,170,0.1)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: 2,
                      bgcolor: 'rgba(0,212,170,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    <CheckCircle sx={{ color: '#00d4aa' }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                    {item.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box id="features" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                mb: 3,
              }}
            >
              Почему выбирают{' '}
              <Box component="span" sx={{ color: '#00d4aa' }}>
                CryptoFlow
              </Box>
            </Typography>
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.6)',
                maxWidth: 600,
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.2rem' },
              }}
            >
              Всё необходимое для успешной торговли криптовалютой в одном решении
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: 'rgba(19, 27, 46, 0.5)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      borderColor: 'rgba(0,212,170,0.3)',
                      '& .feature-icon': {
                        transform: 'scale(1.1)',
                      },
                    },
                  }}
                >
                  <Box
                    className="feature-icon"
                    sx={{
                      transition: 'transform 0.3s ease',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* API Connection Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#0d1220' }}>
        <Container maxWidth="md">
          <Paper
            sx={{
              p: { xs: 3, md: 6 },
              bgcolor: 'rgba(19, 27, 46, 0.8)',
              border: '1px solid rgba(0,212,170,0.2)',
              borderRadius: 4,
              textAlign: 'center',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
              Подключите биржу за 1 минуту
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
              Введите API-ключи и начните торговать. Мы проверим подключение автоматически.
            </Typography>

            {connections.length > 0 && (
              <Box sx={{ mb: 4, textAlign: 'left' }}>
                <Typography variant="subtitle2" sx={{ mb: 2, color: 'rgba(255,255,255,0.7)' }}>
                  Активные подключения:
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {connections.map((conn) => (
                    <Chip
                      key={conn.id}
                      icon={conn.status === 'connected' ? <CheckCircle /> : <ErrorIcon />}
                      label={`${conn.connectionName} (${conn.exchangeName})`}
                      color={conn.status === 'connected' ? 'success' : 'error'}
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Button
              variant="contained"
              size="large"
              onClick={() => setApiModalOpen(true)}
              sx={{
                bgcolor: '#00d4aa',
                color: '#0a0e17',
                fontWeight: 700,
                px: 5,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  bgcolor: '#00e6b8',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 30px rgba(0, 212, 170, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              {connections.length > 0 ? 'Добавить ещё биржу' : 'Подключить биржу'}
            </Button>
          </Paper>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box id="faq" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                mb: 3,
              }}
            >
              Часто задаваемые{' '}
              <Box component="span" sx={{ color: '#00d4aa' }}>
                вопросы
              </Box>
            </Typography>
          </Box>

          <Box>
            {faqItems.map((item, index) => (
              <Accordion
                key={index}
                expanded={expandedFAQ === index}
                onChange={handleFAQChange(index)}
                sx={{
                  bgcolor: 'rgba(19, 27, 46, 0.5)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '12px !important',
                  mb: 2,
                  '&:before': { display: 'none' },
                  '&.Mui-expanded': {
                    borderColor: 'rgba(0,212,170,0.3)',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore sx={{ color: '#00d4aa' }} />}
                  sx={{
                    '& .MuiAccordionSummary-content': { my: 2 },
                  }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          bgcolor: '#050810',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #00d4aa 0%, #00a88a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                CryptoFlow
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>
                Профессиональная платформа для торговли криптовалютой.
                Безопасно, быстро, удобно.
              </Typography>
            </Grid>
            <Grid item xs={6} md={4}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Навигация
              </Typography>
              <List dense>
                <ListItem disableGutters>
                  <ListItemButton onClick={() => scrollToSection('about')} sx={{ px: 0 }}>
                    <ListItemText primary="О нас" sx={{ '& .MuiTypography-root': { color: 'rgba(255,255,255,0.6)' } }} />
                  </ListItemButton>
                </ListItem>
                <ListItem disableGutters>
                  <ListItemButton onClick={() => scrollToSection('features')} sx={{ px: 0 }}>
                    <ListItemText primary="Возможности" sx={{ '& .MuiTypography-root': { color: 'rgba(255,255,255,0.6)' } }} />
                  </ListItemButton>
                </ListItem>
                <ListItem disableGutters>
                  <ListItemButton onClick={() => scrollToSection('faq')} sx={{ px: 0 }}>
                    <ListItemText primary="FAQ" sx={{ '& .MuiTypography-root': { color: 'rgba(255,255,255,0.6)' } }} />
                  </ListItemButton>
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={6} md={4}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Контакты
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 1 }}>
                Email: support@cryptoflow.io
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Telegram: @cryptoflow_support
              </Typography>
            </Grid>
          </Grid>
          <Box
            sx={{
              mt: 4,
              pt: 3,
              borderTop: '1px solid rgba(255,255,255,0.05)',
              textAlign: 'center',
            }}
          >
            <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
              © 2024 CryptoFlow. Все права защищены.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* API Modal */}
      {apiModalOpen && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            p: 2,
          }}
          onClick={() => !isSubmitting && setApiModalOpen(false)}
        >
          <Paper
            sx={{
              p: 4,
              maxWidth: 500,
              width: '100%',
              bgcolor: '#131b2e',
              borderRadius: 3,
              position: 'relative',
              animation: 'modalIn 0.3s ease-out',
              '@keyframes modalIn': {
                from: { opacity: 0, transform: 'scale(0.9)' },
                to: { opacity: 1, transform: 'scale(1)' },
              },
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <IconButton
              onClick={() => !isSubmitting && setApiModalOpen(false)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                color: 'rgba(255,255,255,0.5)',
                '&:hover': { color: '#fff' },
              }}
              disabled={isSubmitting}
            >
              <Close />
            </IconButton>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Подключение биржи
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', mb: 3 }}>
              Введите данные вашего API-ключа для подключения к бирже
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField
                fullWidth
                label="Название подключения"
                value={formData.connectionName}
                onChange={(e) => setFormData({ ...formData, connectionName: e.target.value })}
                placeholder="Мой Binance аккаунт"
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': { borderColor: '#00d4aa' },
                  },
                }}
              />

              <TextField
                fullWidth
                select
                label="Биржа"
                value={formData.exchangeName}
                onChange={(e) => setFormData({ ...formData, exchangeName: e.target.value })}
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': { borderColor: '#00d4aa' },
                  },
                }}
              >
                {exchangeOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                label="API Key"
                value={formData.apiKey}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                placeholder="Введите ваш API Key"
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': { borderColor: '#00d4aa' },
                  },
                }}
              />

              <TextField
                fullWidth
                label="API Secret"
                type="password"
                value={formData.apiSecret}
                onChange={(e) => setFormData({ ...formData, apiSecret: e.target.value })}
                placeholder="Введите ваш API Secret"
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': { borderColor: '#00d4aa' },
                  },
                }}
              />

              {submitError && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  {submitError}
                </Alert>
              )}

              {submitSuccess && (
                <Alert severity="success" sx={{ mt: 1 }}>
                  {submitSuccess}
                </Alert>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => setApiModalOpen(false)}
                disabled={isSubmitting}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: 'rgba(255,255,255,0.4)' },
                }}
              >
                Отмена
              </Button>
              <Button
                fullWidth
                variant="contained"
                onClick={handleSubmitAPI}
                disabled={isSubmitting}
                sx={{
                  bgcolor: '#00d4aa',
                  color: '#0a0e17',
                  fontWeight: 600,
                  '&:hover': { bgcolor: '#00e6b8' },
                  '&:disabled': { bgcolor: 'rgba(0,212,170,0.5)' },
                }}
              >
                {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Проверить подключение'}
              </Button>
            </Box>
          </Paper>
        </Box>
      )}
    </Box>
  );
}
