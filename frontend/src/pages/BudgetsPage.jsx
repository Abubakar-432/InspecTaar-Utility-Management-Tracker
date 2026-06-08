import { useEffect, useState } from 'react';
import { budgetService } from '../services/budgetService';

const categories = [
  'Electricity',
  'Gas',
  'Water',
  'Internet',
  'Other',
];

const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount || 0);

const BudgetsPage = () => {
  const [budgets, setBudgets] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    category: 'Electricity',
    amount: '',
    month: '',
    notes: '',
  });

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      const response =
        await budgetService.getBudgets();

      const budgetList =
        response.data.data.budgets || [];

      setBudgets(budgetList);

      const progressData = {};

      for (const budget of budgetList) {
        try {
          const progressResponse =
            await budgetService.getBudgetProgress(
              budget._id
            );

          progressData[budget._id] =
            progressResponse.data.data.progress;
        } catch {
          progressData[budget._id] = null;
        }
      }

      setProgressMap(progressData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await budgetService.createBudget({
        category: formData.category,
        amount: Number(formData.amount),
        month: formData.month,
        notes: formData.notes,
      });

      setFormData({
        category: 'Electricity',
        amount: '',
        month: '',
        notes: '',
      });

      loadBudgets();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          'Failed to create budget'
      );
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        'Delete this budget?'
      )
    ) {
      return;
    }

    try {
      await budgetService.deleteBudget(id);
      loadBudgets();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          'Failed to delete budget'
      );
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        Loading budgets...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Budget Management
      </h1>

      <form
        onSubmit={handleSubmit}
        className="border rounded-lg p-6 mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          Create Budget
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            {categories.map((category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Budget Amount"
            value={formData.amount}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="month"
            name="month"
            value={formData.month}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="text"
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            className="border p-3 rounded"
          />
        </div>

        <button
          type="submit"
          className="mt-4 px-5 py-2 border rounded"
        >
          Create Budget
        </button>
      </form>

      {budgets.length === 0 ? (
        <div>No budgets found.</div>
      ) : (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border p-3">
                Category
              </th>
              <th className="border p-3">
                Budget
              </th>
              <th className="border p-3">
                Month
              </th>
              <th className="border p-3">
                Progress
              </th>
              <th className="border p-3">
                Status
              </th>
              <th className="border p-3">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {budgets.map((budget) => {
              const progress =
                progressMap[budget._id];

              return (
                <tr key={budget._id}>
                  <td className="border p-3">
                    {budget.category}
                  </td>

                  <td className="border p-3">
                    {formatPKR(
                      budget.amount
                    )}
                  </td>

                  <td className="border p-3">
                    {budget.month}
                  </td>

                  <td className="border p-3">
                    {progress
                      ? `${progress.percentageUsed}%`
                      : '-'}
                  </td>

                  <td className="border p-3">
                    {progress
                      ? progress.status
                      : '-'}
                  </td>

                  <td className="border p-3">
                    <button
                      onClick={() =>
                        handleDelete(
                          budget._id
                        )
                      }
                      className="px-3 py-1 border rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BudgetsPage;