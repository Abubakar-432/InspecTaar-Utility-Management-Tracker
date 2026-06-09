import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="hidden lg:flex justify-between items-center bg-white border-b px-6 py-4">
      <div className="flex items-center gap-3">
       <img
        src={logo}
        alt="Inspec-Taar"
        className="h-10 w-10 object-contain"
       />
        <h1 className="font-semibold text-slate-800">
          Welcome back
        </h1>

        <p className="text-sm text-slate-500">
          {user?.name}
        </p>
      </div>

      <div className="text-sm text-slate-500">
        Utility Management System
      </div>
    </header>
  );
};

export default Navbar;