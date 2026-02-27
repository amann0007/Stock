import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StockCard from '../components/stock/StockCard';
import { stockAPI, watchlistAPI } from '../services/api';
import AuthContext from '../context/AuthContext';
import ThemeContext from '../context/ThemeContext';

const DashboardPage = () => {
  const [stocks, setStocks] = useState([]);
  const [searchSymbol, setSearchSymbol] = useState('');
  const [loading, setLoading] = useState(false);
  const [watchlist, setWatchlist] = useState([]);
  const [watchlistLoading, setWatchlistLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      setWatchlistLoading(true);
      console.log('Fetching watchlist...');
      const response = await watchlistAPI.getWatchlist();
      console.log('Watchlist response:', response.data);
      setWatchlist(response.data.watchlist || []);
    } catch (error) {
      console.error('Failed to fetch watchlist:', error);
      console.error('Error details:', error.response?.data);
      setWatchlist([]);
    } finally {
      setWatchlistLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchSymbol.trim()) return;

    setLoading(true);
    try {
      const response = await stockAPI.searchStock(searchSymbol);
      setStocks([response.data]);
    } catch (error) {
      alert('Stock not found or API error. Check console for details.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen p-6 ${theme.bg} ${theme.text}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8 flex gap-2">
          <input
            type="text"
            placeholder="Enter stock symbol (e.g., AAPL, TSLA, BTC)"
            value={searchSymbol}
            onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
            className="flex-1 p-3 bg-white rounded border border-gray-300 text-black"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {/* Your Balance */}
        <div className={`${theme.card} p-6 rounded-lg mb-8 border ${theme.border}`}>
          <p className="text-gray-400 mb-2">Account Balance</p>
          <p className="text-3xl font-bold text-green-400">${user?.balance?.toFixed(2) || '0.00'}</p>
        </div>

        {/* Search Results */}
        {stocks.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Search Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stocks.map((stock) => (
                <div key={stock.symbol}>
                  <StockCard
                    symbol={stock.symbol}
                    price={stock.price}
                    changePercent={stock.changePercent}
                    high={stock.high}
                    low={stock.low}
                    onSelect={() => navigate(`/stock/${stock.symbol}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Watchlist */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Watchlist</h2>
            {watchlistLoading && <span className="text-blue-400">Loading...</span>}
          </div>
          
          {!watchlistLoading && watchlist.length === 0 ? (
            <div className={`${theme.card} p-6 rounded border ${theme.border} text-gray-400` }>
              <p>No stocks in your watchlist yet.</p>
              <p className="text-sm mt-2">Search for a stock and click "Add to Watchlist" to get started!</p>
            </div>
          ) : (
            <>
              <p className="text-gray-400 mb-4">Click on any stock to view details and trade</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {watchlist.map((symbol) => (
                  <button
                    key={symbol}
                    onClick={() => navigate(`/stock/${symbol}`)}
                    className={`${theme.card} p-4 rounded hover:bg-gray-700 transition border ${theme.border} text-left hover:border-blue-500`}
                  >
                    <p className="text-lg font-semibold text-blue-400">{symbol}</p>
                    <p className="text-sm text-gray-400 mt-2">Click to view details</p>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};;

export default DashboardPage;
