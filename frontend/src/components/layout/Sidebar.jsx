import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiLogOut } from 'react-icons/fi';
import logo from '../../assets/logo.png';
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
  const { logout } = useAuth();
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
      <div className="flex items-center gap-4">
        <img
          src={logo}
          alt="Inspec-Taar"
          className="h-20 w-20 object-contain"
        />

      <div>
         <h2 className="font-bold text-xl text-white">
           Inspec-Taar
         </h2>

         <p className="text-xs text-blue-200">
           Utility Management
         </p>
      </div>
    </div>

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
      <div className="absolute bottom-6 left-4 right-4">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;