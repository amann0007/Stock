import React, { useState, useEffect, useContext } from 'react';
import { transactionAPI } from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import ThemeContext from '../context/ThemeContext';

const UserPanelPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    fetchUserTransactions();
  }, []);

  const fetchUserTransactions = async () => {
    try {
      setLoading(true);
      const response = await transactionAPI.getUserTransactions();
      setTransactions(response.data.transactions);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
      alert('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen p-6 ${theme.bg} ${theme.text}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">My Trading Activity</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className={`${theme.card} p-6 rounded-lg border ${theme.border}`}>
            <p className="text-gray-400 text-sm">Total Transactions</p>
            <p className="text-3xl font-bold">{transactions.length}</p>
          </div>
          <div className={`${theme.card} p-6 rounded-lg border ${theme.border}`}>
            <p className="text-gray-400 text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-400">
              {transactions.filter(t => t.status === 'pending').length}
            </p>
          </div>
          <div className={`${theme.card} p-6 rounded-lg border ${theme.border}`}>
            <p className="text-gray-400 text-sm">Approved</p>
            <p className="text-3xl font-bold text-green-400">
              {transactions.filter(t => t.status === 'approved').length}
            </p>
          </div>
          <div className={`${theme.card} p-6 rounded-lg border ${theme.border}`}>
            <p className="text-gray-400 text-sm">Rejected</p>
            <p className="text-3xl font-bold text-red-400">
              {transactions.filter(t => t.status === 'rejected').length}
            </p>
          </div>
        </div>

        {/* Transactions Table */}
        {loading ? (
          <div className="text-center text-gray-400">Loading...</div>
        ) : transactions.length > 0 ? (
          <TransactionTable transactions={transactions} isAdmin={false} />
        ) : (
          <div className={`${theme.card} p-8 rounded-lg text-center text-gray-400 border ${theme.border}`}>
            No transactions yet. Start trading to see your activity here!
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPanelPage;
