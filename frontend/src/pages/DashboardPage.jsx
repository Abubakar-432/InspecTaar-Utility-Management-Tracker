import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';

const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount ?? 0);

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await userService.getProfile();
        setWallet(response.data.data.wallet);
      } catch (err) {
        setError('Failed to load wallet data. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-canvas">
      {/* ----- Top bar ----- */}
      <header className="bg-surface border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-brand-navy">Inspec-Taar</div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted hidden sm:block">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm border border-line rounded-md hover:bg-brand-pale text-ink transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-1">
            Welcome back, {firstName}
          </h1>
          <p className="text-muted">Here's your wallet overview</p>
        </div>

        {/* ----- Wallet card ----- */}
        <div className="bg-brand-navy text-surface rounded-xl p-8 shadow-card">
          <div className="text-sm text-brand-pale mb-1">Wallet Balance</div>
          {loading ? (
            <div className="text-3xl font-bold opacity-50">Loading…</div>
          ) : error ? (
            <div className="text-warning text-sm">{error}</div>
          ) : (
            <>
              <div className="text-4xl font-bold mb-6">{formatPKR(wallet?.balance)}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-brand-pale">Total Deposits</div>
                  <div className="font-semibold">{formatPKR(wallet?.totalDeposits)}</div>
                </div>
                <div>
                  <div className="text-brand-pale">Total Withdrawals</div>
                  <div className="font-semibold">{formatPKR(wallet?.totalWithdrawals)}</div>
                </div>
                <div>
                  <div className="text-brand-pale">Transfers In</div>
                  <div className="font-semibold">{formatPKR(wallet?.totalTransfersIn)}</div>
                </div>
                <div>
                  <div className="text-brand-pale">Transfers Out</div>
                  <div className="font-semibold">{formatPKR(wallet?.totalTransfersOut)}</div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* ----- Coming-soon panel ----- */}
        <div className="mt-8 bg-surface border border-line rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-2 text-ink">Coming in Phase 2</h2>
          <ul className="text-sm text-muted space-y-1 list-disc list-inside">
            <li>Deposit, withdraw, and transfer money</li>
            <li>Log utility expenses by category (electricity, water, gas, internet)</li>
            <li>Set monthly budgets and get warnings as you approach limits</li>
            <li>View transaction history with filters and printable receipts</li>
            <li>Charts for spending trends and budget usage</li>
          </ul>
        </div>

        {/* ----- Account details ----- */}
        <div className="mt-6 bg-surface border border-line rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4 text-ink">Account Details</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-muted">Name</dt>
              <dd className="text-ink">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-muted">Email</dt>
              <dd className="text-ink">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-muted">Role</dt>
              <dd className="text-ink capitalize">{user?.role}</dd>
            </div>
            <div>
              <dt className="text-muted">Status</dt>
              <dd>
                <span
                  className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                    user?.status === 'active'
                      ? 'bg-success/10 text-success'
                      : 'bg-danger/10 text-danger'
                  }`}
                >
                  {user?.status}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Utility Provider</dt>
              <dd className="text-ink">{user?.utilityProvider}</dd>
            </div>
            <div>
              <dt className="text-muted">Household Size</dt>
              <dd className="text-ink">
                {user?.householdSize} {user?.householdSize === 1 ? 'person' : 'people'}
              </dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;