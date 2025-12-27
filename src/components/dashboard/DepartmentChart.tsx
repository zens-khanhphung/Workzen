import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { departmentStats, departments } from '../../data/mockData';

export function DepartmentChart() {
  const chartData = departments.map(dept => ({
    name: dept.code,
    'Hoàn thành': departmentStats[dept.code]?.completed || 0,
    'Đang xử lý': departmentStats[dept.code]?.inProgress || 0,
    'Chờ xử lý': (departmentStats[dept.code]?.received || 0) + (departmentStats[dept.code]?.waiting || 0),
  }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
          />
          <YAxis 
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-md)'
            }}
          />
          <Legend 
            formatter={(value) => (
              <span className="text-sm text-foreground">{value}</span>
            )}
          />
          <Bar dataKey="Hoàn thành" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Đang xử lý" fill="hsl(45, 93%, 47%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Chờ xử lý" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
