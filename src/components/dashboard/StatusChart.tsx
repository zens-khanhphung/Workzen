import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface StatusChartProps {
  data: {
    received: number;
    inProgress: number;
    waiting: number;
    completed: number;
  };
}

export function StatusChart({ data }: StatusChartProps) {
  const chartData = [
    { name: 'Đã tiếp nhận', value: data.received, color: 'hsl(217, 91%, 60%)' },
    { name: 'Đang xử lý', value: data.inProgress, color: 'hsl(45, 93%, 47%)' },
    { name: 'Chờ phản hồi', value: data.waiting, color: 'hsl(25, 95%, 53%)' },
    { name: 'Hoàn thành', value: data.completed, color: 'hsl(142, 71%, 45%)' },
  ];

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-md)'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value) => (
              <span className="text-sm text-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
