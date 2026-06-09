import { useEffect, useState } from 'react';
import { expenseService } from '../services/expenseService';
import DashboardLayout from '../components/layout/DashboardLayout';
import CategorySelect from '../components/ui/CategorySelect';
import MonthSelect from '../components/ui/MonthSelect';
import { motion } from 'framer-motion';
import {
  FiTrash2,
  FiPlus,
  FiDollarSign,
} from 'react-icons/fi';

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

const getCategoryStyle = (category) => {
  switch (category) {
    case 'Electricity':
      return 'bg-yellow-100 text-yellow-700';
    case 'Water':
      return 'bg-blue-100 text-blue-700';
    case 'Gas':
      return 'bg-orange-100 text-orange-700';
    case 'Internet':
      return 'bg-purple-100 text-purple-700';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};

const ExpensesPage = () => {
  const [expenses, setExpenses] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [formData, setFormData] =
    useState({
      category: 'Electricity',
      amount: '',
      billMonth: '',
      notes: '',
    });

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses =
    async () => {
      try {
        const response =
          await expenseService.getExpenses();

        setExpenses(
          response.data.data
            .expenses || []
        );
      } catch (err) {
        setError(
          err.response?.data
            ?.message ||
            'Failed to load expenses'
        );
      } finally {
        setLoading(false);
      }
    };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await expenseService.createExpense(
          {
            category:
              formData.category,
            amount: Number(
              formData.amount
            ),
            billMonth:
              formData.billMonth,
            notes: formData.notes,
          }
        );

        setFormData({
          category:
            'Electricity',
          amount: '',
          billMonth: '',
          notes: '',
        });

        loadExpenses();
      } catch (err) {
        alert(
          err.response?.data
            ?.message ||
            'Failed to create expense'
        );
      }
    };

  const handleDelete =
    async (id) => {
      if (
        !window.confirm(
          'Delete this expense?'
        )
      )
        return;

      try {
        await expenseService.deleteExpense(
          id
        );

        loadExpenses();
      } catch (err) {
        alert(
          err.response?.data
            ?.message ||
            'Failed to delete expense'
        );
      }
    };

  const totalExpenses =
    expenses.reduce(
      (sum, expense) =>
        sum + expense.amount,
      0
    );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">
            Expense Management
          </h1>

          <p className="text-slate-500 mt-2">
            Track and manage
            utility expenses.
          </p>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-3xl text-white p-8 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <FiDollarSign size={32} />

            <div>
              <p className="text-blue-100">
                Total Expenses
              </p>

              <h2 className="text-5xl font-bold text-white mt-2">
                {formatPKR(
                  totalExpenses
                )}
              </h2>
            </div>
          </div>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <FiPlus />
            Add Expense
          </h2>

          <form
            onSubmit={
              handleSubmit
            }
            className="grid lg:grid-cols-2 gap-6"
          >
            <CategorySelect
              value={
                formData.category
              }
              onChange={(
                value
              ) =>
                setFormData({
                  ...formData,
                  category:
                    value,
                })
              }
              options={
                categories
              }
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={
                formData.amount
              }
              onChange={
                handleChange
              }
              className="border border-slate-300 rounded-xl p-4"
              required
            />

            <MonthSelect
              value={
                formData.billMonth
              }
              onChange={(
                value
              ) =>
                setFormData({
                  ...formData,
                  billMonth:
                    value,
                })
              }
            />

            <input
              type="text"
              name="notes"
              placeholder="Notes"
              value={
                formData.notes
              }
              onChange={
                handleChange
              }
              className="border border-slate-300 rounded-xl p-4"
            />

            <button
              type="submit"
              className="lg:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold"
            >
              Create Expense
            </button>
          </form>
        </div>

        {/* Expense History */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8">
          <h2 className="text-2xl font-semibold mb-6">
            Expense History
          </h2>

          {loading ? (
            <p>Loading...</p>
          ) : expenses.length === 0 ? (
            <p className="text-slate-500">
              No expenses found.
            </p>
          ) : (
            <div className="grid gap-5">
              {expenses.map(
                (expense) => (
                  <motion.div
                    key={expense._id}
                    whileHover={{
                      y: -3,
                    }}
                    className="border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex flex-col lg:flex-row lg:justify-between gap-5">
                      <div>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getCategoryStyle(
                            expense.category
                          )}`}
                        >
                          {expense.category}
                        </span>

                        <p className="text-slate-500">
                          {expense.billMonth}
                        </p>

                        {expense.notes && (
                          <p className="mt-3 text-slate-700">
                            {expense.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-5">
                        <div className="text-right">
                          <p className="text-slate-500 text-sm">
                            Amount
                          </p>

                          <p className="text-2xl font-bold text-slate-800">
                            {formatPKR(
                              expense.amount
                            )}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            handleDelete(
                              expense._id
                            )
                          }
                          className="text-red-500 hover:text-red-700 transition"
                        >
                          <FiTrash2
                            size={22}
                          />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          )}
        </div>

        {error && (
          <div className="text-red-600">
            {error}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ExpensesPage;