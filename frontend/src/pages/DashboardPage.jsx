import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { reportService } from '../services/reportService';

import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/ui/StatCard';
import ExpensePieChart from '../components/charts/ExpensePieChart';

import {
  FiCreditCard,
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiRepeat,
} from 'react-icons/fi';

const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount ?? 0);

const DashboardPage = () => {
  const { user } = useAuth();

  const [wallet, setWallet] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const profileResponse =
          await userService.getProfile();

        setWallet(
          profileResponse.data.data.wallet
        );

        try {
          const reportResponse =
            await reportService.getDashboardReport();

          console.log(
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
    user?.name?.split(' ')[0] || 'User';

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Welcome back, {firstName}
          </h1>

          <p className="text-slate-500 mt-2">
            Monitor your utility bills,
            expenses and budgets in one
            place.
          </p>
        </div>

        {/* Wallet Hero */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 rounded-3xl p-8 shadow-xl text-white">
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
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="Deposits"
            value={formatPKR(
              wallet?.totalDeposits
            )}
            icon={<FiCreditCard />}
          />

          <StatCard
            title="Withdrawals"
            value={formatPKR(
              wallet?.totalWithdrawals
            )}
            icon={<FiArrowDownCircle />}
          />

          <StatCard
            title="Transfers In"
            value={formatPKR(
              wallet?.totalTransfersIn
            )}
            icon={<FiArrowUpCircle />}
          />

          <StatCard
            title="Transfers Out"
            value={formatPKR(
              wallet?.totalTransfersOut
            )}
            icon={<FiRepeat />}
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <ExpensePieChart
            expenses={expenses}
          />

          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              Quick Insights
            </h2>

            <div className="space-y-4">
              <div className="border rounded-xl p-4">
                <p className="text-sm text-slate-500">
                  Utility Provider
                </p>

                <p className="font-semibold text-lg">
                  {
                    user?.utilityProvider
                  }
                </p>
              </div>

              <div className="border rounded-xl p-4">
                <p className="text-sm text-slate-500">
                  Household Size
                </p>

                <p className="font-semibold text-lg">
                  {
                    user?.householdSize
                  }{' '}
                  people
                </p>
              </div>

              <div className="border rounded-xl p-4">
                <p className="text-sm text-slate-500">
                  Account Status
                </p>

                <p className="font-semibold text-green-600">
                  {user?.status}
                </p>
              </div>
            </div>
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