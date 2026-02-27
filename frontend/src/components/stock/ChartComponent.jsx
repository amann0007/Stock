import React, { useState, useEffect } from 'react';

const ChartComponent = ({ data }) => {
  const [chartDimensions, setChartDimensions] = useState({
    width: 700,
    height: 400,
    padding: 40
  });

  if (!data || data.length === 0) {
    return <div className="text-gray-400">No chart data available</div>;
  }

  const prices = data.map(d => d.close);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice || 1;

  const { width, height, padding } = chartDimensions;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // Calculate points for the line
  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * chartWidth,
    y: padding + height - (((d.close - minPrice) / priceRange) * chartHeight + padding)
  }));

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-300">
      <h3 className="text-black text-lg font-semibold mb-4">Price Chart (Last 30 days)</h3>
      <svg width={width} height={height} className="bg-white rounded">
        {/* Grid */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={`hline-${i}`}
            x1={padding}
            y1={padding + (chartHeight / 4) * i}
            x2={width - padding}
            y2={padding + (chartHeight / 4) * i}
            stroke="#374151"
            strokeDasharray="5,5"
          />
        ))}

        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2"
        />

        {/* Points */}
        {points.map((p, i) => (
          <circle key={`point-${i}`} cx={p.x} cy={p.y} r="3" fill="#3B82F6" />
        ))}

        {/* Y-axis labels */}
        {[0, 1, 2, 3, 4].map(i => (
          <text
            key={`label-${i}`}
            x={padding - 10}
            y={padding + (chartHeight / 4) * i + 5}
            textAnchor="end"
            fill="#9CA3AF"
            fontSize="12"
          >
            ${(minPrice + (priceRange / 4) * (4 - i)).toFixed(0)}
          </text>
        ))}
      </svg>
    </div>
  );
};

export default ChartComponent;
