import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiDollarSign,
  FiPieChart,
  FiBell,
  FiShield,
  FiX,
} from 'react-icons/fi';

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  const links = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: <FiHome />,
    },
    {
      name: 'Expenses',
      path: '/expenses',
      icon: <FiDollarSign />,
    },
    {
      name: 'Budgets',
      path: '/budgets',
      icon: <FiPieChart />,
    },
    {
      name: 'Notifications',
      path: '/notifications',
      icon: <FiBell />,
    },
    {
      name: 'Admin',
      path: '/admin',
      icon: <FiShield />,
    },
  ];

  return (
    <aside
      className={`
        fixed top-0 left-0 z-50
        h-full w-64
        bg-blue-700 text-white
        transform transition-transform duration-300
        ${
          sidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full'
        }
        lg:translate-x-0
      `}
    >
      <div className="flex justify-between items-center p-5 border-b border-blue-600">
        <h2 className="font-bold text-xl">
          Inspec-Taar
        </h2>

        <button
          className="lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        >
          <FiX size={22} />
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() =>
              setSidebarOpen(false)
            }
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition
              ${
                isActive
                  ? 'bg-white text-blue-700'
                  : 'hover:bg-blue-600'
              }`
            }
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;