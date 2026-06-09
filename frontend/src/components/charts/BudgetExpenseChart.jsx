import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

const BudgetExpenseChart = ({
  expenses = [],
  budgets = [],
}) => {
  const categories = [
    'Electricity',
    'Gas',
    'Water',
    'Internet',
    'Other',
  ];

  const chartData = categories.map(
    (category) => {
      const budgetAmount =
        budgets
          .filter(
            (budget) =>
              budget.category ===
              category
          )
          .reduce(
            (sum, budget) =>
              sum + budget.amount,
            0
          );

      const spentAmount =
        expenses
          .filter(
            (expense) =>
              expense.category ===
              category
          )
          .reduce(
            (sum, expense) =>
              sum + expense.amount,
            0
          );

      return {
        category,
        Budget: budgetAmount,
        Spent: spentAmount,
      };
    }
  );

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
      <h2 className="text-lg font-semibold mb-4">
        Budget vs Expenses
      </h2>

      <div className="h-80">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="Budget"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="Spent"
              fill="#f97316"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BudgetExpenseChart;