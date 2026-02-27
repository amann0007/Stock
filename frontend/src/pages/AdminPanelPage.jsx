import React, { useState, useEffect } from 'react';
import { authAPI, transactionAPI } from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';

const AdminPanelPage = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('transactions');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, transRes] = await Promise.all([
        authAPI.getAllUsers?.() || Promise.resolve({ data: { users: [] } }),
        transactionAPI.getAllTransactions()
      ]);
      
      setAllUsers(usersRes.data.users || []);
      setTransactions(transRes.data.transactions);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      alert('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveTransaction = async (transactionId) => {
    try {
      await transactionAPI.approveTransaction(transactionId);
      alert('Transaction approved!');
      fetchData();
    } catch (error) {
      console.error('Failed to approve transaction:', error);
      alert('Failed to approve transaction');
    }
  };

  const handleRejectTransaction = async (transactionId) => {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;

    try {
      await transactionAPI.rejectTransaction(transactionId, reason);
      alert('Transaction rejected!');
      fetchData();
    } catch (error) {
      console.error('Failed to reject transaction:', error);
      alert('Failed to reject transaction');
    }
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>

        {/* Tab Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-4 py-2 rounded font-semibold ${
              activeTab === 'transactions'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-black'
            }`}
          >
            Transactions ({transactions.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded font-semibold ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-black'
            }`}
          >
            Users ({allUsers.length})
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Loading...</div>
        ) : activeTab === 'transactions' ? (
          <div>
            <h2 className="text-2xl font-bold mb-4">Pending Transactions</h2>
            <TransactionTable
              transactions={transactions}
              onApprove={handleApproveTransaction}
              onReject={handleRejectTransaction}
              isAdmin={true}
            />
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-4">All Users</h2>
            <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-black">Username</th>
                    <th className="px-6 py-3 text-left text-black">Email</th>
                    <th className="px-6 py-3 text-left text-black">Role</th>
                    <th className="px-6 py-3 text-left text-black">Balance</th>
                    <th className="px-6 py-3 text-left text-black">Watchlist</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((user) => (
                    <tr key={user._id} className="border-t border-gray-200">
                      <td className="px-6 py-4 font-semibold">{user.username}</td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-sm ${
                          user.role === 'admin'
                            ? 'bg-purple-200 text-purple-800'
                            : 'bg-gray-200 text-gray-800'
                        }`}>
                          {user.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">${user.balance?.toFixed(2) || '0.00'}</td>
                      <td className="px-6 py-4">{user.watchlist?.length || 0} stocks</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanelPage;
