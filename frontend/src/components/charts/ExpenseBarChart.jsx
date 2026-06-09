import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

import { Cell } from 'recharts';

const ExpenseBarChart = ({
  expenses = [],
}) => {
  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category =
      expense.category || 'Other';

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      expense.amount;
  });

  const chartData = Object.entries(
    categoryTotals
  ).map(([name, value]) => ({
    name,
    value,
  }));

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
        <h2 className="text-lg font-semibold mb-4">
          Expense Comparison
        </h2>

        <p className="text-slate-500">
          No expense data available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
      <h2 className="text-lg font-semibold mb-4">
        Expense Comparison
      </h2>

      <div className="h-80">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="value"
              radius={[8, 8, 0, 0]}
            >
             {chartData.map((entry, index) => {
               const colors = {
                 Electricity: '#f59e0b',
                 Gas: '#f97316',
                 Water: '#3b82f6',
                 Internet: '#8b5cf6',
                 Other: '#64748b',
               };

               return (
                 <Cell
                  key={`cell-${index}`}
                  fill={
                    colors[entry.name] ||
                    '#64748b'
                  }
                 />
               );
             })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseBarChart;