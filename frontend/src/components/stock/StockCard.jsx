import React from 'react';

const StockCard = ({ symbol, price, changePercent, high, low, onSelect }) => {
  const isPositive = parseFloat(changePercent) >= 0;

  return (
    <div
      onClick={onSelect}
      className="bg-white p-6 rounded-lg cursor-pointer hover:bg-gray-100 transition border border-gray-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-white">{symbol}</h3>
          <p className="text-gray-400">Stock</p>
        </div>
        <span className={`text-2xl font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          ${price.toFixed(2)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-gray-400 text-sm">High</p>
          <p className="text-white font-semibold">${high.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Low</p>
          <p className="text-white font-semibold">${low.toFixed(2)}</p>
        </div>
      </div>

      <div className="mt-4">
        <p className={`text-lg font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '📈' : '📉'} {changePercent}%
        </p>
      </div>
    </div>
  );
};

export default StockCard;
