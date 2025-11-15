import React from 'react';
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line } from 'recharts';

interface ChartData {
  name: string;
  [key: string]: number | string;
}

interface LineChartProps {
  data: ChartData[];
  dataKey: string;
  title: string;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-yellow-500/50 p-3 rounded-lg shadow-lg">
        <p className="label text-yellow-400">{`${label}`}</p>
        <p className="intro text-white">{`Price: $${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const ReusableLineChart: React.FC<LineChartProps> = ({ data, dataKey, title }) => {
  return (
    <div className="bg-gray-900/50 p-4 rounded-lg border border-yellow-500/20 shadow-inner shadow-black">
      <h3 className="text-xl font-bold text-yellow-400 mb-4">{title}</h3>
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(212, 175, 55, 0.2)" />
            <XAxis dataKey="name" stroke="#888" tick={{ fontSize: 12 }} />
            <YAxis stroke="#888" tick={{ fontSize: 12 }} tickFormatter={(value) => `$${Number(value).toFixed(2)}`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#D4AF37' }} />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#D4AF37"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 8, filter: 'drop-shadow(0 0 5px #D4AF37)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReusableLineChart;
