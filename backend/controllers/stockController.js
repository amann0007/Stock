import axios from 'axios';

// Mock data for stocks when API is rate limited
const mockStockData = {
  'AAPL': { symbol: 'AAPL', price: 274.23, high: 274.94, low: 271.05, prevClose: 272.14, change: 2.09, changePercent: '0.7680%', timestamp: '2026-02-25' },
  'GOOGL': { symbol: 'GOOGL', price: 180.52, high: 182.1, low: 178.5, prevClose: 179.8, change: 0.72, changePercent: '0.4005%', timestamp: '2026-02-25' },
  'TSLA': { symbol: 'TSLA', price: 245.81, high: 248.3, low: 242.5, prevClose: 242.15, change: 3.66, changePercent: '1.5125%', timestamp: '2026-02-25' },
  'MSFT': { symbol: 'MSFT', price: 336.47, high: 338.2, low: 335.1, prevClose: 335.9, change: 0.57, changePercent: '0.1697%', timestamp: '2026-02-25' },
  'AMZN': { symbol: 'AMZN', price: 189.64, high: 191.5, low: 188.2, prevClose: 188.9, change: 0.74, changePercent: '0.3914%', timestamp: '2026-02-25' },
  'BTC': { symbol: 'BTC', price: 42850.75, high: 43200.0, low: 42500.0, prevClose: 41950.25, change: 900.50, changePercent: '2.1488%', timestamp: '2026-02-25' },
  'ETH': { symbol: 'ETH', price: 2485.60, high: 2520.0, low: 2450.0, prevClose: 2455.30, change: 30.30, changePercent: '1.2345%', timestamp: '2026-02-25' },
  'META': { symbol: 'META', price: 498.75, high: 502.0, low: 495.0, prevClose: 495.80, change: 2.95, changePercent: '0.5948%', timestamp: '2026-02-25' },
  'NVDA': { symbol: 'NVDA', price: 875.42, high: 885.0, low: 870.0, prevClose: 868.95, change: 6.47, changePercent: '0.7449%', timestamp: '2026-02-25' },
  'AMD': { symbol: 'AMD', price: 142.80, high: 146.0, low: 140.5, prevClose: 140.25, change: 2.55, changePercent: '1.8179%', timestamp: '2026-02-25' }
};

// Search stock by symbol - Get real-time data from external API
export const searchStock = async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    // Using Alpha Vantage API (FREE TIER)
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;

    try {
      const response = await axios.get(url, { timeout: 5000 });

      if (response.data && response.data['Global Quote'] && response.data['Global Quote']['01. symbol']) {
        const quote = response.data['Global Quote'];
        
        return res.json({
          symbol: quote['01. symbol'],
          price: parseFloat(quote['05. price']),
          high: parseFloat(quote['03. high']),
          low: parseFloat(quote['04. low']),
          prevClose: parseFloat(quote['08. previous close']),
          change: parseFloat(quote['09. change']),
          changePercent: quote['10. change percent'],
          timestamp: quote['07. latest trading day']
        });
      }
    } catch (apiError) {
      console.warn('Alpha Vantage API failed, using mock data:', apiError.message);
    }

    // Fallback to mock data if API is rate limited or fails
    const mockData = mockStockData[symbol.toUpperCase()];
    if (mockData) {
      return res.json(mockData);
    }

    return res.status(404).json({ message: `Stock symbol ${symbol} not found` });
  } catch (error) {
    console.error('Stock API error:', error.message);
    res.status(500).json({ 
      message: 'Failed to fetch stock data',
      error: error.message
    });
  }
};

// Mock historical data for demo purposes
const mockHistoricalData = {
  'AAPL': [
    { timestamp: '2026-02-25 16:00', open: 272.5, close: 274.23, high: 274.94, low: 271.05, volume: 2500000 },
    { timestamp: '2026-02-25 15:00', open: 271.2, close: 272.1, high: 273.5, low: 270.5, volume: 1800000 },
    { timestamp: '2026-02-25 14:00', open: 270.0, close: 271.5, high: 272.0, low: 269.5, volume: 1600000 },
    { timestamp: '2026-02-25 13:00', open: 272.0, close: 270.2, high: 272.5, low: 269.8, volume: 2100000 },
    { timestamp: '2026-02-25 12:00', open: 273.5, close: 272.1, high: 273.8, low: 271.5, volume: 1900000 }
  ],
  'GOOGL': [
    { timestamp: '2026-02-25 16:00', open: 179.8, close: 180.52, high: 182.1, low: 178.5, volume: 1900000 },
    { timestamp: '2026-02-25 15:00', open: 179.0, close: 179.9, high: 181.2, low: 178.8, volume: 1500000 },
    { timestamp: '2026-02-25 14:00', open: 178.2, close: 179.3, high: 180.1, low: 177.9, volume: 1400000 },
    { timestamp: '2026-02-25 13:00', open: 180.0, close: 178.5, high: 180.5, low: 178.0, volume: 1600000 },
    { timestamp: '2026-02-25 12:00', open: 181.2, close: 179.8, high: 181.5, low: 179.2, volume: 1700000 }
  ],
  'TSLA': [
    { timestamp: '2026-02-25 16:00', open: 242.15, close: 245.81, high: 248.3, low: 242.5, volume: 3200000 },
    { timestamp: '2026-02-25 15:00', open: 241.8, close: 242.5, high: 246.2, low: 241.0, volume: 2800000 },
    { timestamp: '2026-02-25 14:00', open: 244.0, close: 241.9, high: 245.5, low: 240.8, volume: 2600000 },
    { timestamp: '2026-02-25 13:00', open: 246.0, close: 243.8, high: 246.5, low: 242.5, volume: 3100000 },
    { timestamp: '2026-02-25 12:00', open: 248.0, close: 245.5, high: 248.2, low: 244.8, volume: 2900000 }
  ],
  'MSFT': [
    { timestamp: '2026-02-25 16:00', open: 334.5, close: 336.47, high: 338.2, low: 335.1, volume: 1700000 },
    { timestamp: '2026-02-25 15:00', open: 335.0, close: 334.8, high: 337.0, low: 334.5, volume: 1500000 },
    { timestamp: '2026-02-25 14:00', open: 333.5, close: 335.2, high: 336.0, low: 333.0, volume: 1600000 },
    { timestamp: '2026-02-25 13:00', open: 336.0, close: 333.8, high: 336.5, low: 332.5, volume: 1800000 },
    { timestamp: '2026-02-25 12:00', open: 338.0, close: 336.2, high: 338.5, low: 335.8, volume: 1700000 }
  ],
  'AMZN': [
    { timestamp: '2026-02-25 16:00', open: 188.5, close: 189.64, high: 191.5, low: 188.2, volume: 2100000 },
    { timestamp: '2026-02-25 15:00', open: 188.0, close: 188.8, high: 190.0, low: 187.5, volume: 1900000 },
    { timestamp: '2026-02-25 14:00', open: 187.5, close: 188.2, high: 189.5, low: 187.0, volume: 2000000 },
    { timestamp: '2026-02-25 13:00', open: 189.0, close: 187.6, high: 189.5, low: 186.8, volume: 2200000 },
    { timestamp: '2026-02-25 12:00', open: 190.5, close: 188.9, high: 190.8, low: 188.5, volume: 2100000 }
  ],
  'BTC': [
    { timestamp: '2026-02-25 16:00', open: 41950.0, close: 42850.75, high: 43200.0, low: 42500.0, volume: 28500000 },
    { timestamp: '2026-02-25 15:00', open: 41500.0, close: 41950.0, high: 42500.0, low: 41300.0, volume: 25000000 },
    { timestamp: '2026-02-25 14:00', open: 42100.0, close: 41450.0, high: 42300.0, low: 41200.0, volume: 24000000 },
    { timestamp: '2026-02-25 13:00', open: 42800.0, close: 42100.0, high: 43000.0, low: 42000.0, volume: 26000000 },
    { timestamp: '2026-02-25 12:00', open: 43500.0, close: 42750.0, high: 43800.0, low: 42500.0, volume: 27500000 }
  ],
  'ETH': [
    { timestamp: '2026-02-25 16:00', open: 2455.3, close: 2485.6, high: 2520.0, low: 2450.0, volume: 9500000 },
    { timestamp: '2026-02-25 15:00', open: 2420.0, close: 2455.3, high: 2480.0, low: 2415.0, volume: 8900000 },
    { timestamp: '2026-02-25 14:00', open: 2465.0, close: 2420.0, high: 2475.0, low: 2410.0, volume: 8700000 },
    { timestamp: '2026-02-25 13:00', open: 2505.0, close: 2465.0, high: 2520.0, low: 2450.0, volume: 9200000 },
    { timestamp: '2026-02-25 12:00', open: 2545.0, close: 2500.0, high: 2560.0, low: 2480.0, volume: 9500000 }
  ],
  'META': [
    { timestamp: '2026-02-25 16:00', open: 495.8, close: 498.75, high: 502.0, low: 495.0, volume: 1900000 },
    { timestamp: '2026-02-25 15:00', open: 493.0, close: 495.8, high: 500.0, low: 492.5, volume: 1700000 },
    { timestamp: '2026-02-25 14:00', open: 497.0, close: 493.2, high: 498.5, low: 492.0, volume: 1800000 },
    { timestamp: '2026-02-25 13:00', open: 502.0, close: 497.0, high: 503.0, low: 496.0, volume: 2000000 },
    { timestamp: '2026-02-25 12:00', open: 508.0, close: 501.5, high: 509.0, low: 500.0, volume: 1900000 }
  ],
  'NVDA': [
    { timestamp: '2026-02-25 16:00', open: 868.95, close: 875.42, high: 885.0, low: 870.0, volume: 2400000 },
    { timestamp: '2026-02-25 15:00', open: 872.0, close: 868.95, high: 880.0, low: 867.0, volume: 2200000 },
    { timestamp: '2026-02-25 14:00', open: 865.0, close: 872.5, high: 878.0, low: 864.0, volume: 2300000 },
    { timestamp: '2026-02-25 13:00', open: 878.0, close: 865.0, high: 880.0, low: 863.0, volume: 2500000 },
    { timestamp: '2026-02-25 12:00', open: 885.0, close: 877.5, high: 888.0, low: 875.0, volume: 2400000 }
  ],
  'AMD': [
    { timestamp: '2026-02-25 16:00', open: 140.25, close: 142.80, high: 146.0, low: 140.5, volume: 1500000 },
    { timestamp: '2026-02-25 15:00', open: 139.5, close: 140.25, high: 144.0, low: 139.0, volume: 1300000 },
    { timestamp: '2026-02-25 14:00', open: 141.0, close: 139.6, high: 143.0, low: 138.5, volume: 1400000 },
    { timestamp: '2026-02-25 13:00', open: 143.5, close: 141.0, high: 144.5, low: 140.0, volume: 1600000 },
    { timestamp: '2026-02-25 12:00', open: 146.0, close: 143.2, high: 147.0, low: 142.5, volume: 1500000 }
  ]
};

// Get historical data for chart
export const getHistoricalData = async (req, res) => {
  try {
    const { symbol, interval = '60min' } = req.query;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${apiKey}`;

    try {
      const response = await axios.get(url, { timeout: 5000 });

      if (response.data && response.data[`Time Series (${interval})`]) {
        const timeSeries = response.data[`Time Series (${interval})`];
        const chartData = Object.entries(timeSeries)
          .slice(0, 30) // Get last 30 data points
          .reverse()
          .map(([timestamp, data]) => ({
            timestamp,
            open: parseFloat(data['1. open']),
            close: parseFloat(data['4. close']),
            high: parseFloat(data['2. high']),
            low: parseFloat(data['3. low']),
            volume: parseInt(data['5. volume'])
          }));

        return res.json({ chartData });
      }
    } catch (apiError) {
      console.warn('Historical API failed, using mock data:', apiError.message);
    }

    // Fallback to mock data if API is rate limited or fails
    const mockData = mockHistoricalData[symbol.toUpperCase()];
    if (mockData) {
      return res.json({ chartData: mockData });
    }

    return res.status(404).json({ message: 'Historical data not found' });
  } catch (error) {
    console.error('Historical data API error:', error.message);
    res.status(500).json({ 
      message: 'Failed to fetch historical data',
      error: error.message
    });
  }
};

export default { searchStock, getHistoricalData };
