import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import logo from '../assets/logo-blue.png';

import {
  FiZap,
  FiDroplet,
  FiWifi,
  FiActivity,
  FiShield,
  FiPieChart,
} from 'react-icons/fi';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <FiZap />,
      title: 'Electricity Tracking',
      description:
        'Monitor electricity expenses and stay ahead of monthly bills.',
    },
    {
      icon: <FiDroplet />,
      title: 'Water Monitoring',
      description:
        'Track water utility spending and identify trends.',
    },
    {
      icon: <FiWifi />,
      title: 'Internet Costs',
      description:
        'Manage internet expenses alongside other household utilities.',
    },
    {
      icon: <FiPieChart />,
      title: 'Budget Management',
      description:
        'Set monthly limits and receive spending alerts.',
    },
    {
      icon: <FiActivity />,
      title: 'Analytics',
      description:
        'Visualize spending habits through charts and reports.',
    },
    {
      icon: <FiShield />,
      title: 'Secure Platform',
      description:
        'Protected with JWT authentication and secure account management.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-blue-700"
          >
            Inspec-Taar
          </Link>

          <nav className="flex gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="px-5 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-xl transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="mb-8">
              <img
               src={logo}
               alt="Inspec-Taar"
               className="h-24 w-auto mb-6"
              />

             <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
               Utility Management Platform
             </div>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Stop Fearing
              <span className="text-blue-600">
                {' '}
                Your Utility Bill
              </span>
            </h1>

            <p className="text-xl text-slate-600 mt-6">
              Track electricity, water, gas and internet
              expenses. Set budgets, receive alerts and
              make smarter financial decisions.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/register"
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Start Tracking
              </Link>

              <Link
                to="/login"
                className="px-8 py-4 border border-slate-300 rounded-xl font-semibold hover:bg-slate-50 transition"
              >
                Login
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="bg-gradient-to-br from-blue-700 to-blue-500 rounded-3xl p-10 text-white shadow-2xl">
              <h3 className="text-xl font-semibold">
                Monthly Overview
              </h3>

              <div className="mt-6 text-5xl font-bold">
                PKR 25,400
              </div>

              <div className="mt-3 text-blue-100">
                Total Utility Spending
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm">
                    Electricity
                  </div>
                  <div className="font-bold">
                    PKR 12,000
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm">
                    Internet
                  </div>
                  <div className="font-bold">
                    PKR 4,000
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm">
                    Water
                  </div>
                  <div className="font-bold">
                    PKR 2,400
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-sm">
                    Gas
                  </div>
                  <div className="font-bold">
                    PKR 7,000
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600">
                5+
              </div>
              <div className="text-slate-600 mt-2">
                Utility Categories
              </div>
            </div>

            <div>
              <div className="text-4xl font-bold text-blue-600">
                Real-Time
              </div>
              <div className="text-slate-600 mt-2">
                Budget Tracking
              </div>
            </div>

            <div>
              <div className="text-4xl font-bold text-blue-600">
                Secure
              </div>
              <div className="text-slate-600 mt-2">
                JWT Authentication
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Everything You Need
          </h2>

          <p className="text-slate-600 mt-4">
            Designed to help households manage utility
            expenses efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              whileHover={{
                y: -5,
              }}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <div className="text-blue-600 text-3xl mb-4">
                {feature.icon}
              </div>

              <h3 className="font-semibold text-xl mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;