import { useEffect, useState } from 'react';
import { notificationService } from '../../services/notificationService';
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiBell,
} from 'react-icons/fi';

const DashboardAlerts = () => {
  const [notifications, setNotifications] =
    useState([]);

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
      }
    };

  const recentNotifications =
    notifications.slice(0, 5);

  const getIcon = (type) => {
    switch (type) {
      case 'budget_exceeded':
        return (
          <FiAlertTriangle className="text-red-500" />
        );

      case 'budget_warning':
        return (
          <FiAlertTriangle className="text-yellow-500" />
        );

      default:
        return (
          <FiCheckCircle className="text-green-500" />
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <FiBell
          size={20}
          className="text-blue-600"
        />

        <h2 className="text-xl font-semibold">
          Alerts & Notifications
        </h2>
      </div>

      {recentNotifications.length ===
      0 ? (
        <div className="text-slate-500">
          No notifications available.
        </div>
      ) : (
        <div className="space-y-4">
          {recentNotifications.map(
            (notification) => (
              <div
                key={
                  notification._id
                }
                className={`border rounded-xl p-4 ${
                  notification.isRead
                    ? 'opacity-70'
                    : 'border-blue-300 bg-blue-50'
                }`}
              >
                <div className="flex gap-3">
                  <div className="mt-1">
                    {getIcon(
                      notification.type
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {
                        notification.title
                      }
                    </h3>

                    <p className="text-sm text-slate-600 mt-1">
                      {
                        notification.message
                      }
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default DashboardAlerts;