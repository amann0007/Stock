import React from 'react';

const TransactionTable = ({ transactions, onApprove, onReject, isAdmin = false }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-black">Symbol</th>
            <th className="px-6 py-3 text-left text-black">Type</th>
            <th className="px-6 py-3 text-left text-black">Quantity</th>
            <th className="px-6 py-3 text-left text-black">Price</th>
            <th className="px-6 py-3 text-left text-black">Total</th>
            <th className="px-6 py-3 text-left text-black">Status</th>
            {isAdmin && <th className="px-6 py-3 text-left text-black">User</th>}
            {isAdmin && <th className="px-6 py-3 text-left text-black">Action</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction._id} className="border-t border-gray-200">
              <td className="px-6 py-4 text-black font-semibold">{transaction.symbol}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded text-sm ${
                  transaction.type === 'buy'
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800'
                }`}>
                  {transaction.type.toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 text-black">{transaction.quantity}</td>
              <td className="px-6 py-4 text-black">${transaction.price.toFixed(2)}</td>
              <td className="px-6 py-4 text-black font-semibold">${transaction.totalAmount.toFixed(2)}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded text-sm ${
                  transaction.status === 'approved'
                    ? 'bg-green-200 text-green-800'
                    : transaction.status === 'pending'
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-red-200 text-red-800'
                }`}>
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
              </td>
              {isAdmin && <td className="px-6 py-4 text-white">{transaction.username}</td>}
              {isAdmin && transaction.status === 'pending' && (
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => onApprove(transaction._id)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => onReject(transaction._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {transactions.length === 0 && (
        <div className="text-center text-gray-600 py-8">
          No transactions found
        </div>
      )}
    </div>
  );
};

export default TransactionTable;
