import { useState } from 'react';
import { FiMenu } from 'react-icons/fi';

import Sidebar from './Sidebar';
import Navbar from './Navbar';

import logo from '../../assets/logo.png';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}

      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between bg-white border-b px-4 py-3">
          <button
            onClick={() =>
              setSidebarOpen(true)
            }
          >
            <FiMenu size={24} />
          </button>

          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Inspec-Taar"
              className="h-8 w-8 object-contain"
            />

            <span className="font-bold text-lg text-blue-600">
              Inspec-Taar
            </span>
          </div>

          <div className="w-6" />
        </div>

        <Navbar />

        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;