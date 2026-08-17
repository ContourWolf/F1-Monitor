import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function PointsLineChart({ data, color = '#E8002D', label = 'Points' }) {
  if (!data?.length) return null;

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#222228" />
        <XAxis
          dataKey="year"
          tick={{ fill: '#6B6B7A', fontSize: 11, fontFamily: 'DM Mono' }}
          axisLine={{ stroke: '#222228' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#6B6B7A', fontSize: 11, fontFamily: 'DM Mono' }}
          axisLine={false}
          tickLine={false}
          width={40}
        />
        <Tooltip
          contentStyle={{ background: '#1A1A1F', border: '1px solid #333340', borderRadius: 4, fontFamily: 'DM Mono', fontSize: 12 }}
          labelStyle={{ color: '#F0EFE9' }}
          itemStyle={{ color }}
        />
        <Line
          type="monotone"
          dataKey="points"
          stroke={color}
          strokeWidth={2}
          dot={{ fill: color, r: 3 }}
          activeDot={{ r: 5 }}
          animationDuration={800}
          name={label}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
