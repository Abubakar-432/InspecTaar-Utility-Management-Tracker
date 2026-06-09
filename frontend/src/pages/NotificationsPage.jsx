import { useEffect, useState } from 'react';
import { notificationService } from '../services/notificationService';

import DashboardLayout from '../components/layout/DashboardLayout';

import { motion } from 'framer-motion';

import {
  FiBell,
  FiCheckCircle,
  FiAlertTriangle,
  FiAlertOctagon,
  FiInfo,
  FiCheck,
} from 'react-icons/fi';

const NotificationsPage = () => {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications =
    async () => {
      try {
        const response =
          await notificationService.getNotifications();

        setNotifications(
          response.data.data
            .notifications || []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  const markAsRead =
    async (id) => {
      try {
        await notificationService.markAsRead(
          id
        );

        loadNotifications();
      } catch (error) {
        console.error(error);
      }
    };

  const markAllAsRead =
    async () => {
      try {
        await notificationService.markAllAsRead();

        loadNotifications();
      } catch (error) {
        console.error(error);
      }
    };

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.isRead
    ).length;

  const exceededCount =
    notifications.filter(
      (notification) =>
        notification.type ===
        'budget_exceeded'
    ).length;

  const warningCount =
    notifications.filter(
      (notification) =>
        notification.type ===
          'budget_warning' ||
        notification.type ===
          'budget_watch'
    ).length;

  const getNotificationStyle = (
    type
  ) => {
    switch (type) {
      case 'budget_exceeded':
        return {
          icon: (
            <FiAlertOctagon />
          ),
          badge:
            'bg-red-100 text-red-700',
          border:
            'border-red-200',
          iconBg:
            'bg-red-100 text-red-600',
        };

      case 'budget_warning':
        return {
          icon: (
            <FiAlertTriangle />
          ),
          badge:
            'bg-orange-100 text-orange-700',
          border:
            'border-orange-200',
          iconBg:
            'bg-orange-100 text-orange-600',
        };

      case 'budget_watch':
        return {
          icon: (
            <FiAlertTriangle />
          ),
          badge:
            'bg-yellow-100 text-yellow-700',
          border:
            'border-yellow-200',
          iconBg:
            'bg-yellow-100 text-yellow-600',
        };

      default:
        return {
          icon: <FiInfo />,
          badge:
            'bg-blue-100 text-blue-700',
          border:
            'border-blue-200',
          iconBg:
            'bg-blue-100 text-blue-600',
        };
    }
  };

  const getTypeLabel = (
    type
  ) => {
    switch (type) {
      case 'budget_exceeded':
        return 'Budget Exceeded';

      case 'budget_warning':
        return 'Budget Warning';

      case 'budget_watch':
        return 'Budget Watch';

      default:
        return 'System';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading notifications...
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
            Notifications
          </h1>

          <p className="text-slate-500 mt-2">
            Stay informed about
            budgets, alerts and
            system activity.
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
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div>
              <p className="text-blue-100">
                Notification Center
              </p>

              <h2 className="text-5xl font-bold text-white mt-2">
                {
                  notifications.length
                }
              </h2>

              <p className="mt-3 text-blue-100">
                Total notifications
              </p>
            </div>

            <button
              onClick={
                markAllAsRead
              }
              className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-slate-100 transition"
            >
              Mark All Read
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6">
            <p className="text-slate-500 text-sm">
              Unread
            </p>

            <h3 className="text-4xl font-bold text-blue-600 mt-2">
              {unreadCount}
            </h3>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6">
            <p className="text-slate-500 text-sm">
              Warnings
            </p>

            <h3 className="text-4xl font-bold text-orange-500 mt-2">
              {warningCount}
            </h3>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6">
            <p className="text-slate-500 text-sm">
              Exceeded
            </p>

            <h3 className="text-4xl font-bold text-red-500 mt-2">
              {exceededCount}
            </h3>
          </div>
        </div>

        {/* Notifications List */}
        {notifications.length ===
        0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-10 text-center">
            <FiBell
              size={50}
              className="mx-auto text-slate-300 mb-4"
            />

            <h3 className="text-xl font-semibold">
              No Notifications
            </h3>

            <p className="text-slate-500 mt-2">
              You're all caught
              up.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {notifications.map(
              (
                notification,
                index
              ) => {
                const style =
                  getNotificationStyle(
                    notification.type
                  );

                return (
                  <motion.div
                    key={
                      notification._id
                    }
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        index *
                        0.05,
                    }}
                    whileHover={{
                      y: -3,
                    }}
                    className={`bg-white rounded-3xl border shadow-md p-6 transition-all ${
                      style.border
                    } ${
                      notification.isRead
                        ? 'opacity-75'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
                      <div className="flex gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${style.iconBg}`}
                        >
                          {
                            style.icon
                          }
                        </div>

                        <div>
                          <div className="flex flex-wrap gap-3 items-center">
                            <h3 className="font-semibold text-lg text-slate-900">
                              {
                                notification.title
                              }
                            </h3>

                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${style.badge}`}
                            >
                              {getTypeLabel(
                                notification.type
                              )}
                            </span>

                            {!notification.isRead && (
                              <span className="w-3 h-3 rounded-full bg-blue-500" />
                            )}
                          </div>

                          <p className="text-slate-600 mt-2">
                            {
                              notification.message
                            }
                          </p>

                          <p className="text-sm text-slate-400 mt-3">
                            {new Date(
                              notification.createdAt
                            ).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {!notification.isRead && (
                        <button
                          onClick={() =>
                            markAsRead(
                              notification._id
                            )
                          }
                          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition self-start"
                        >
                          <FiCheck />
                          Mark Read
                        </button>
                      )}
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

export default NotificationsPage;