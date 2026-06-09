import { useEffect, useState } from 'react';
import { budgetService } from '../services/budgetService';
import DashboardLayout from '../components/layout/DashboardLayout';
import CategorySelect from '../components/ui/CategorySelect';
import MonthSelect from '../components/ui/MonthSelect';

import { motion } from 'framer-motion';
import {
  FiTrash2,
  FiTarget,
  FiPlus,
  FiTrendingUp,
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

const getStatusStyle = (status) => {
  switch (status) {
    case 'safe':
      return {
        badge: 'bg-green-100 text-green-700',
        bar: 'bg-green-500',
      };

    case 'watch':
      return {
        badge: 'bg-yellow-100 text-yellow-700',
        bar: 'bg-yellow-500',
      };

    case 'warning':
      return {
        badge: 'bg-orange-100 text-orange-700',
        bar: 'bg-orange-500',
      };

    case 'exceeded':
      return {
        badge: 'bg-red-100 text-red-700',
        bar: 'bg-red-500',
      };

    default:
      return {
        badge: 'bg-slate-100 text-slate-700',
        bar: 'bg-slate-500',
      };
  }
};

const BudgetsPage = () => {
  const [budgets, setBudgets] = useState([]);
  const [progressMap, setProgressMap] =
    useState({});

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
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
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await budgetService.createBudget(
          {
            category:
              formData.category,
            amount: Number(
              formData.amount
            ),
            month:
              formData.month,
            notes:
              formData.notes,
          }
        );

        setFormData({
          category:
            'Electricity',
          amount: '',
          month: '',
          notes: '',
        });

        loadBudgets();
      } catch (err) {
        alert(
          err.response?.data
            ?.message ||
            'Failed to create budget'
        );
      }
    };

  const handleDelete =
    async (id) => {
      if (
        !window.confirm(
          'Delete this budget?'
        )
      ) {
        return;
      }

      try {
        await budgetService.deleteBudget(
          id
        );

        loadBudgets();
      } catch (err) {
        alert(
          err.response?.data
            ?.message ||
            'Failed to delete budget'
        );
      }
    };

  const totalBudget =
    budgets.reduce(
      (sum, budget) =>
        sum + budget.amount,
      0
    );

  const totalSpent =
    Object.values(
      progressMap
    ).reduce(
      (sum, progress) =>
        sum +
        (progress?.spentAmount ||
          0),
      0
    );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading budgets...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Budget Management
          </h1>

          <p className="text-slate-500 mt-2">
            Create monthly budgets
            and monitor spending.
          </p>
        </div>

        {/* Summary Card */}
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
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center gap-4">
              <FiTarget size={34} />

              <div>
                <p className="text-blue-100">
                  Total Budget
                </p>

                <h2 className="text-5xl font-bold text-white">
                  {formatPKR(
                    totalBudget
                  )}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FiTrendingUp
                size={34}
              />

              <div>
                <p className="text-blue-100">
                  Total Spent
                </p>

                <h2 className="text-5xl font-bold text-white">
                  {formatPKR(
                    totalSpent
                  )}
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Create Budget Form */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <FiPlus />
            Create Budget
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
              placeholder="Budget Amount"
              value={
                formData.amount
              }
              onChange={
                handleChange
              }
              className="border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <MonthSelect
              value={
                formData.month
              }
              onChange={(
                value
              ) =>
                setFormData({
                  ...formData,
                  month: value,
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
              className="border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="submit"
              className="lg:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
            >
              Create Budget
            </button>
          </form>
        </div>

        {/* Budget Cards */}
        {budgets.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-8 text-center text-slate-500">
            No budgets found.
          </div>
        ) : (
          <div className="grid gap-6">
            {budgets.map(
              (budget) => {
                const progress =
                  progressMap[
                    budget._id
                  ];

                const status =
                  getStatusStyle(
                    progress?.status
                  );

                return (
                  <motion.div
                    key={
                      budget._id
                    }
                    whileHover={{
                      y: -4,
                    }}
                    className="bg-white rounded-3xl border border-slate-200 shadow-md p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
                      <div>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getCategoryStyle(
                            budget.category
                          )}`}
                        >
                          {
                            budget.category
                          }
                        </span>

                        <h3 className="text-2xl font-bold">
                          {formatPKR(
                            budget.amount
                          )}
                        </h3>

                        <p className="text-slate-500 mt-1">
                          {
                            budget.month
                          }
                        </p>

                        {budget.notes && (
                          <p className="mt-3 text-slate-700">
                            {
                              budget.notes
                            }
                          </p>
                        )}
                      </div>

                      <div className="lg:w-1/2">
                        {progress ? (
                          <>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm text-slate-500">
                                Budget
                                Usage
                              </span>

                              <span className="font-semibold">
                                {
                                  progress.percentageUsed
                                }
                                %
                              </span>
                            </div>

                            <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${status.bar}`}
                                style={{
                                  width: `${Math.min(
                                    progress.percentageUsed,
                                    100
                                  )}%`,
                                }}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-5 text-sm">
                              <div>
                                <p className="text-slate-500">
                                  Spent
                                </p>

                                <p className="font-semibold">
                                  {formatPKR(
                                    progress.spentAmount
                                  )}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-500">
                                  Remaining
                                </p>

                                <p className="font-semibold">
                                  {formatPKR(
                                    progress.remainingAmount
                                  )}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${status.badge}`}
                              >
                                {
                                  progress.status
                                }
                              </span>

                              <button
                                onClick={() =>
                                  handleDelete(
                                    budget._id
                                  )
                                }
                                className="text-red-500 hover:text-red-700 transition"
                              >
                                <FiTrash2
                                  size={
                                    22
                                  }
                                />
                              </button>
                            </div>
                          </>
                        ) : (
                          <p className="text-slate-500">
                            Progress
                            unavailable
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              }
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BudgetsPage;