import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const COLORS = [
  '#f59e0b', // Electricity (yellow)
  '#f97316', // Gas (orange)
  '#3b82f6', // Water (blue)
  '#8b5cf6', // Internet (purple)
  '#64748b', // Other (slate)
];

const ExpensePieChart = ({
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
          Expense Breakdown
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
        Expense Breakdown
      </h2>

      <div className="h-[350px] w-full min-h-[350px]">
        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {chartData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpensePieChart;