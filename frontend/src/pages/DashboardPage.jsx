import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { reportService } from '../services/reportService';

import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/ui/StatCard';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import ExpenseBarChart from '../components/charts/ExpenseBarChart';
import BudgetUsageCard from '../components/ui/BudgetUsageCard';
import TopCategoryCard from '../components/ui/TopCategoryCard';
import BudgetExpenseChart from '../components/charts/BudgetExpenseChart';
import DashboardAlerts from '../components/dashboard/DashboardAlerts';

import { motion } from 'framer-motion';

import {
  FiCreditCard,
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiRepeat,
  FiTarget,
  FiActivity,
} from 'react-icons/fi';

const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount ?? 0);

const DashboardPage = () => {
  const { user } = useAuth();

  const [wallet, setWallet] =
    useState(null);

  const [expenses, setExpenses] =
    useState([]);

  const [reportData, setReportData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadDashboard =
      async () => {
        try {
          const profileResponse =
            await userService.getProfile();

          setWallet(
            profileResponse.data.data
              .wallet
          );

          try {
            const reportResponse =
              await reportService.getDashboardReport();

            setReportData(
              reportResponse.data.data
            );

            setExpenses(
              reportResponse.data.data
                ?.expenses || []
            );
          } catch (error) {
            console.log(
              'Dashboard report unavailable'
            );
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    loadDashboard();
  }, []);

  const firstName =
    user?.name?.split(' ')[0] ||
    'User';

  const topCategory = (() => {
    const totals = {};

    expenses.forEach(
      (expense) => {
        totals[
          expense.category
        ] =
          (totals[
            expense.category
          ] || 0) +
          expense.amount;
      }
    );

    const sorted =
      Object.entries(
        totals
      ).sort(
        (a, b) => b[1] - a[1]
      );

    return sorted[0] || null;
  })();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Welcome back,{' '}
            {firstName}
          </h1>

          <p className="text-slate-500 mt-2">
            Monitor your utility
            bills, expenses and
            budgets in one place.
          </p>
        </div>

        {/* Wallet Hero */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 rounded-3xl p-8 shadow-xl text-white"
        >
          <p className="text-blue-100">
            Wallet Balance
          </p>

          <h2 className="text-5xl font-bold mt-3 text-white">
            {loading
              ? 'Loading...'
              : formatPKR(
                  wallet?.balance
                )}
          </h2>

          <p className="mt-4 text-blue-100">
            Utility Tracking &
            Financial Monitoring
          </p>
        </motion.div>

        {/* Wallet Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="Deposits"
            value={formatPKR(
              wallet?.totalDeposits
            )}
            icon={
              <FiCreditCard />
            }
          />

          <StatCard
            title="Withdrawals"
            value={formatPKR(
              wallet?.totalWithdrawals
            )}
            icon={
              <FiArrowDownCircle />
            }
          />

          <StatCard
            title="Transfers In"
            value={formatPKR(
              wallet?.totalTransfersIn
            )}
            icon={
              <FiArrowUpCircle />
            }
          />

          <StatCard
            title="Transfers Out"
            value={formatPKR(
              wallet?.totalTransfersOut
            )}
            icon={<FiRepeat />}
          />
        </div>

        {/* Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

        <div className="xl:col-span-2">
          <BudgetUsageCard
           percentage={
           reportData?.budgetUsagePercentage || 0
           }
           spent={
           reportData?.totalExpenses || 0
           }
           budget={
           reportData?.totalBudgetAmount || 0
           }
          />
        </div>

        <StatCard
         title="Total Budgets"
         value={
         reportData?.totalBudgets || 0
         }
         icon={<FiTarget />}
        />

        <StatCard
         title="Expense Records"
         value={
         reportData?.totalExpenseRecords || 0
         }
         icon={<FiActivity />}
        />

        <TopCategoryCard
          category={
            topCategory
              ? topCategory[0]
              : null
          }
          amount={
            topCategory
            ? topCategory[1]
            : 0
          }
        />
      </div>

        {/* Charts */}
        <div className="grid xl:grid-cols-2 gap-6">
          <ExpensePieChart
            expenses={expenses}
          />

          <ExpenseBarChart
            expenses={expenses}
          />
        </div>

        <BudgetExpenseChart
          expenses={
           reportData?.expenses || []
          }
          budgets={
           reportData?.budgets || []
          }
        />

        <DashboardAlerts />

        {/* Quick Insights */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-6">
            Quick Insights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            <InsightCard
              label="Utility Provider"
              value={
                user?.utilityProvider
              }
            />

            <InsightCard
              label="Household Size"
              value={`${user?.householdSize} people`}
            />

            <InsightCard
              label="Account Status"
              value={user?.status}
              valueClass="text-green-600"
            />

            <InsightCard
              label="Total Expenses"
              value={formatPKR(
                reportData?.totalExpenses
              )}
            />

            <InsightCard
              label="Total Budgets"
              value={
                reportData?.totalBudgets ||
                0
              }
            />
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-6">
            Account Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoItem
              label="Name"
              value={user?.name}
            />

            <InfoItem
              label="Email"
              value={user?.email}
            />

            <InfoItem
              label="Role"
              value={user?.role}
            />

            <InfoItem
              label="Status"
              value={user?.status}
            />

            <InfoItem
              label="Utility Provider"
              value={
                user?.utilityProvider
              }
            />

            <InfoItem
              label="Household Size"
              value={`${user?.householdSize} people`}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const InsightCard = ({
  label,
  value,
  valueClass = '',
}) => (
  <div className="border rounded-xl p-4">
    <p className="text-sm text-slate-500">
      {label}
    </p>

    <p
      className={`font-semibold text-lg ${valueClass}`}
    >
      {value}
    </p>
  </div>
);

const InfoItem = ({
  label,
  value,
}) => (
  <div>
    <p className="text-sm text-slate-500">
      {label}
    </p>

    <p className="font-medium text-slate-800">
      {value}
    </p>
  </div>
);

export default DashboardPage;