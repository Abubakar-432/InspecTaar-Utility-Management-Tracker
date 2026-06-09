import { useEffect, useState } from 'react';
import { adminService } from '../services/adminService';

import DashboardLayout from '../components/layout/DashboardLayout';

import { motion } from 'framer-motion';

import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiCreditCard,
  FiDollarSign,
  FiTarget,
  FiSearch,
  FiShield,
  FiAlertTriangle,
} from 'react-icons/fi';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);

  const [users, setUsers] =
    useState([]);

  const [
    suspiciousTransactions,
    setSuspiciousTransactions,
  ] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState('');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData =
    async () => {
      try {
        const [
          statsResponse,
          usersResponse,
          suspiciousResponse,
        ] = await Promise.all([
          adminService.getStatistics(),
          adminService.getUsers(),
          adminService.getSuspiciousTransactions(),
        ]);

        setStats(
          statsResponse.data.data
        );

        setUsers(
          usersResponse.data.data
            .users || []
        );

        setSuspiciousTransactions(
          suspiciousResponse.data.data
            .transactions || []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  const toggleUserStatus =
    async (user) => {
      try {
        if (
          user.status ===
          'blocked'
        ) {
          await adminService.unblockUser(
            user._id
          );
        } else {
          await adminService.blockUser(
            user._id
          );
        }

        loadAdminData();
      } catch (error) {
        console.error(error);

        alert(
          'Failed to update user'
        );
      }
    };

  const filteredUsers =
    users.filter((user) => {
      const searchTerm =
        search.toLowerCase();

      return (
        user.name
          .toLowerCase()
          .includes(searchTerm) ||
        user.email
          .toLowerCase()
          .includes(searchTerm)
      );
    });

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading admin dashboard...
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
            Admin Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Monitor users,
            transactions and
            platform activity.
          </p>
        </div>

        {/* Hero */}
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
          <div className="flex justify-between items-center flex-wrap gap-6">
            <div>
              <p className="text-blue-100">
                Admin Control Center
              </p>

              <h2 className="text-5xl font-bold text-white mt-2">
                {
                  stats.totalUsers
                }
              </h2>

              <p className="text-blue-100 mt-2">
                Registered Users
              </p>
            </div>

            <div className="bg-white/20 px-6 py-4 rounded-2xl backdrop-blur-sm">
              <p className="text-blue-100 text-sm">
                Transactions
              </p>

              <h3 className="text-3xl font-bold">
                {
                  stats.totalTransactions
                }
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <StatCard
            title="Total Users"
            value={
              stats.totalUsers
            }
            icon={<FiUsers />}
          />

          <StatCard
            title="Active Users"
            value={
              stats.activeUsers
            }
            icon={
              <FiUserCheck />
            }
          />

          <StatCard
            title="Blocked Users"
            value={
              stats.blockedUsers
            }
            icon={<FiUserX />}
          />

          <StatCard
            title="Transactions"
            value={
              stats.totalTransactions
            }
            icon={
              <FiCreditCard />
            }
          />

          <StatCard
            title="Expenses"
            value={
              stats.totalExpenses
            }
            icon={
              <FiDollarSign />
            }
          />

          <StatCard
            title="Budgets"
            value={
              stats.totalBudgets
            }
            icon={<FiTarget />}
          />
        </div>

        {/* User Management */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold">
              User Management
            </h2>

            <div className="relative w-full lg:w-80">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full border border-slate-300 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredUsers.map(
              (user) => (
                <motion.div
                  key={user._id}
                  whileHover={{
                    y: -4,
                  }}
                  className="border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                      {user.name
                        ?.charAt(
                          0
                        )
                        ?.toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {user.name}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {
                          user.email
                        }
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        Role
                      </span>

                      <span className="font-medium capitalize">
                        {
                          user.role
                        }
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        Status
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status ===
                          'blocked'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        {
                          user.status
                        }
                      </span>
                    </div>
                  </div>

                  {user.role !==
                    'admin' && (
                    <button
                      onClick={() =>
                        toggleUserStatus(
                          user
                        )
                      }
                      className={`w-full py-3 rounded-xl font-semibold transition ${
                        user.status ===
                        'blocked'
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      {user.status ===
                      'blocked'
                        ? 'Unblock User'
                        : 'Block User'}
                    </button>
                  )}
                </motion.div>
              )
            )}
          </div>
        </div>

        {/* Suspicious Transactions */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-8">
            Suspicious Transactions
          </h2>

          {suspiciousTransactions.length ===
          0 ? (
            <div className="text-center py-10">
              <FiShield
                size={50}
                className="mx-auto text-green-500 mb-4"
              />

              <h3 className="text-xl font-semibold">
                No Suspicious
                Activity
              </h3>

              <p className="text-slate-500 mt-2">
                Everything looks
                normal.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {suspiciousTransactions.map(
                (
                  transaction
                ) => (
                  <motion.div
                    key={
                      transaction._id
                    }
                    whileHover={{
                      y: -3,
                    }}
                    className="border border-red-200 rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                        <FiAlertTriangle />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold">
                          Transaction{' '}
                          {
                            transaction.transactionId
                          }
                        </h3>

                        <p className="text-slate-500 mt-1">
                          Type:{' '}
                          {
                            transaction.type
                          }
                        </p>

                        <p className="font-bold text-lg mt-2">
                          Rs{' '}
                          {
                            transaction.amount
                          }
                        </p>

                        <div className="flex flex-wrap gap-2 mt-3">
                          {transaction.suspiciousReasons?.map(
                            (
                              reason,
                              index
                            ) => (
                              <span
                                key={
                                  index
                                }
                                className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs"
                              >
                                {
                                  reason
                                }
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

const StatCard = ({
  title,
  value,
  icon,
}) => (
  <motion.div
    whileHover={{
      y: -4,
    }}
    className="bg-white rounded-2xl border border-slate-200 shadow-md p-6"
  >
    <div className="flex justify-between items-center">
      <div>
        <p className="text-slate-500 text-sm">
          {title}
        </p>

        <h3 className="text-4xl font-bold text-slate-900 mt-2">
          {value}
        </h3>
      </div>

      <div className="text-blue-600 text-3xl">
        {icon}
      </div>
    </div>
  </motion.div>
);

export default AdminDashboardPage;