import { useEffect, useState } from 'react';
import { expenseService } from '../services/expenseService';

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

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    category: 'Electricity',
    amount: '',
    billMonth: '',
    notes: '',
  });

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const response =
        await expenseService.getExpenses();

      setExpenses(
        response.data.data.expenses || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to load expenses'
      );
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
      await expenseService.createExpense({
        category: formData.category,
        amount: Number(formData.amount),
        billMonth: formData.billMonth,
        notes: formData.notes,
      });

      setFormData({
        category: 'Electricity',
        amount: '',
        billMonth: '',
        notes: '',
      });

      loadExpenses();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          'Failed to create expense'
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Delete this expense?'
    );

    if (!confirmed) return;

    try {
      await expenseService.deleteExpense(id);

      loadExpenses();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          'Failed to delete expense'
      );
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        Loading expenses...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Expense Management
      </h1>

      <form
        onSubmit={handleSubmit}
        className="border rounded-lg p-6 mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          Add Expense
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
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="month"
            name="billMonth"
            value={formData.billMonth}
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
          Create Expense
        </button>
      </form>

      {error && (
        <div className="mb-4 text-red-600">
          {error}
        </div>
      )}

      {expenses.length === 0 ? (
        <div>No expenses found.</div>
      ) : (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border p-3">
                Category
              </th>
              <th className="border p-3">
                Amount
              </th>
              <th className="border p-3">
                Bill Month
              </th>
              <th className="border p-3">
                Notes
              </th>
              <th className="border p-3">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <tr key={expense._id}>
                <td className="border p-3">
                  {expense.category}
                </td>

                <td className="border p-3">
                  {formatPKR(expense.amount)}
                </td>

                <td className="border p-3">
                  {expense.billMonth}
                </td>

                <td className="border p-3">
                  {expense.notes || '-'}
                </td>

                <td className="border p-3">
                  <button
                    onClick={() =>
                      handleDelete(expense._id)
                    }
                    className="px-3 py-1 border rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpensesPage;