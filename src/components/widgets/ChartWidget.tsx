import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { createChart, IChartApi, ISeriesApi } from 'lightweight-charts';

interface ChartWidgetProps {
  connectionId: string;
  symbol: string;
}

export default function ChartWidget({ symbol }: ChartWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create chart
    const chart = createChart(containerRef.current, {
      layout: {
        background: { color: 'transparent' },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: 'rgba(255, 255, 255, 0.1)' },
        horzLines: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      timeScale: {
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      rightPriceScale: {
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#00d4aa',
      downColor: '#ff6b6b',
      borderVisible: false,
      wickUpColor: '#00d4aa',
      wickDownColor: '#ff6b6b',
    });

    // Sample data - in production, fetch from API
    const sampleData = generateSampleData();
    candleSeries.setData(sampleData);

    chart.timeScale().fitContent();

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;

    const handleResize = () => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [symbol]);

  return (
    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box ref={containerRef} sx={{ width: '100%', height: '100%' }} />
    </Box>
  );
}

function generateSampleData() {
  const data = [];
  let time = Date.now() - 30 * 24 * 60 * 60 * 1000;
  let price = 40000;

  for (let i = 0; i < 100; i++) {
    const open = price;
    const close = price + (Math.random() - 0.5) * 1000;
    const high = Math.max(open, close) + Math.random() * 500;
    const low = Math.min(open, close) - Math.random() * 500;

    data.push({
      time: Math.floor(time / 1000) as any,
      open,
      high,
      low,
      close,
    });

    price = close;
    time += 24 * 60 * 60 * 1000;
  }

  return data;
}
