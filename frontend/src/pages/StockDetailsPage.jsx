import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ChartComponent from '../components/stock/ChartComponent';
import { stockAPI, watchlistAPI, transactionAPI } from '../services/api';
import AuthContext from '../context/AuthContext';
import ThemeContext from '../context/ThemeContext';

const StockDetailsPage = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { user, refreshUser } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const [stock, setStock] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);

  const [transactionForm, setTransactionForm] = useState({
    type: 'buy',
    quantity: 1,
    price: 0
  });

  useEffect(() => {
    fetchStockDetails();
  }, [symbol]);

  const fetchStockDetails = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      console.log('Token present:', !!token);
      console.log('Fetching stock data for:', symbol);
      
      const [stockRes, historyRes] = await Promise.all([
        stockAPI.searchStock(symbol),
        stockAPI.getHistoricalData(symbol)
      ]);

      console.log('Stock data received:', stockRes.data);
      setStock(stockRes.data);
      setChartData(historyRes.data.chartData || []);
      setTransactionForm(prev => ({ ...prev, price: stockRes.data.price }));

      // Check if in watchlist
      if (user?.watchlist?.includes(symbol)) {
        setInWatchlist(true);
      }
    } catch (error) {
      console.error('Failed to fetch stock details:', error);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      
      if (error.response?.status === 401) {
        alert('Session expired. Please log in again.');
        navigate('/login');
      } else if (error.response?.status === 404) {
        alert('Stock not found or endpoint error. Check browser console.');
      } else {
        alert(`Failed to fetch stock data: ${error.response?.data?.message || error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = async () => {
    try {
      console.log('Adding to watchlist:', symbol);
      const response = await watchlistAPI.addWatchlist(symbol);
      console.log('Add watchlist response:', response.data);
      setInWatchlist(true);
      alert(`${symbol} added to watchlist!`);
      // Refresh user to update watchlist count in navbar
      await refreshUser();
    } catch (error) {
      console.error('Failed to add to watchlist:', error);
      console.error('Error details:', error.response?.data);
      alert(error.response?.data?.message || 'Failed to add to watchlist');
    }
  };

  const handleRemoveFromWatchlist = async () => {
    try {
      console.log('Removing from watchlist:', symbol);
      const response = await watchlistAPI.removeWatchlist(symbol);
      console.log('Remove watchlist response:', response.data);
      setInWatchlist(false);
      alert(`${symbol} removed from watchlist!`);
      // Refresh user to update watchlist count in navbar
      await refreshUser();
    } catch (error) {
      console.error('Failed to remove from watchlist:', error);
      console.error('Error details:', error.response?.data);
      alert(error.response?.data?.message || 'Failed to remove from watchlist');
    }
  };

  const handleSubmitTransaction = async (e) => {
    e.preventDefault();
    
    if (transactionForm.quantity <= 0) {
      alert('Quantity must be greater than 0');
      return;
    }

    try {
      console.log('Submitting transaction:', {
        symbol,
        type: transactionForm.type,
        quantity: transactionForm.quantity,
        price: transactionForm.price
      });
      
      await transactionAPI.submitTransaction(
        symbol,
        transactionForm.type,
        transactionForm.quantity,
        transactionForm.price
      );
      alert('Transaction submitted for approval!');
      setTransactionForm({ type: 'buy', quantity: 1, price: stock.price });
    } catch (error) {
      console.error('Failed to submit transaction:', error);
      console.error('Error response:', error.response?.data);
      alert(error.response?.data?.message || error.message || 'Failed to submit transaction');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen text-white">Loading...</div>;
  }

  if (!stock) {
    return <div className="flex items-center justify-center min-h-screen text-white">Stock not found</div>;
  }

  const totalAmount = transactionForm.quantity * transactionForm.price;

  return (
    <div className={`min-h-screen p-6 ${theme.bg} ${theme.text}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-4 text-blue-400 hover:text-blue-300"
          >
            ← Back to Dashboard
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold">{stock.symbol}</h1>
              <p className="text-3xl text-blue-400 mt-2">${stock.price.toFixed(2)}</p>
              <p className={`text-xl mt-2 ${parseFloat(stock.changePercent) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {parseFloat(stock.changePercent) >= 0 ? '📈' : '📉'} {stock.changePercent}%
              </p>
            </div>
            <button
              onClick={inWatchlist ? handleRemoveFromWatchlist : handleAddToWatchlist}
              className={`px-6 py-3 rounded font-semibold ${
                inWatchlist
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {inWatchlist ? '❌ Remove from Watchlist' : '⭐ Add to Watchlist'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart */}
          <div className="lg:col-span-2">
            <ChartComponent data={chartData} />
            
            {/* Stock Info */}
            <div className={`${theme.card} p-6 rounded-lg mt-8 grid grid-cols-2 gap-4 border ${theme.border}`}>
              <div>
                <p className="text-gray-400">High</p>
                <p className="text-2xl font-bold">${stock.high.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-400">Low</p>
                <p className="text-2xl font-bold">${stock.low.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-400">Previous Close</p>
                <p className="text-2xl font-bold">${stock.prevClose.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-400">Change</p>
                <p className={`text-2xl font-bold ${parseFloat(stock.change) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  ${stock.change?.toFixed(2) || '0.00'}
                </p>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className={`${theme.card} p-6 rounded-lg border ${theme.border} h-fit`}>
            <h2 className="text-2xl font-bold mb-6">Place Trade</h2>
            
            <form onSubmit={handleSubmitTransaction} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Transaction Type</label>
                <select
                  value={transactionForm.type}
                  onChange={(e) =>
                    setTransactionForm({ ...transactionForm, type: e.target.value })
                  }
                  className="w-full p-3 bg-white rounded text-black border border-gray-600"
                >
                  <option value="buy">Buy</option>
                  <option value="sell">Sell</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={transactionForm.quantity}
                  onChange={(e) =>
                    setTransactionForm({
                      ...transactionForm,
                      quantity: parseInt(e.target.value)
                    })
                  }
                  className="w-full p-3 bg-white rounded text-black border border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Price per Share</label>
                <input
                  type="number"
                  step="0.01"
                  value={transactionForm.price}
                  onChange={(e) =>
                    setTransactionForm({
                      ...transactionForm,
                      price: parseFloat(e.target.value)
                    })
                  }
                  className="w-full p-3 bg-white rounded text-black border border-gray-600"
                />
              </div>

              <div className={`${theme.bg} p-4 rounded border ${theme.border}`}>
                <p className="text-gray-400">Total Amount</p>
                <p className="text-3xl font-bold text-blue-400">${totalAmount.toFixed(2)}</p>
              </div>

              {transactionForm.type === 'buy' && (
                <div className="text-sm text-gray-400 bg-white p-3 rounded">
                  Available Balance: ${user?.balance?.toFixed(2) || '0.00'}
                </div>
              )}

              <button
                type="submit"
                className={`w-full py-3 rounded font-semibold ${
                  transactionForm.type === 'buy'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Submit {transactionForm.type === 'buy' ? 'Buy' : 'Sell'} Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockDetailsPage;
