import { FiTarget } from 'react-icons/fi';

const BudgetUsageCard = ({
  percentage = 0,
  spent = 0,
  budget = 0,
}) => {
  const formatPKR = (amount) =>
    new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const getColor = () => {
    if (percentage >= 90)
      return 'bg-red-500';

    if (percentage >= 75)
      return 'bg-yellow-500';

    return 'bg-green-500';
  };

  const getStatus = () => {
    if (budget === 0)
      return 'No Budget Created';

    if (percentage >= 100)
      return 'Budget Exceeded';

    if (percentage >= 90)
      return 'Critical';

    if (percentage >= 75)
      return 'Warning';

    return 'Healthy';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-slate-500 text-sm">
            Budget Usage
          </p>

          <h3 className="text-3xl font-bold text-slate-800 mt-1">
            {budget === 0
              ? '--'
              : `${percentage}%`}
          </h3>
        </div>

        <div className="text-blue-600 text-3xl">
          <FiTarget />
        </div>
      </div>

      {budget === 0 ? (
        <div className="mt-4">
          <p className="font-medium text-slate-700">
            No Budget Created
          </p>

          <p className="text-sm text-slate-500 mt-1">
            Create your first budget
            to start tracking usage.
          </p>
        </div>
      ) : (
        <>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className={`${getColor()} h-3 rounded-full transition-all duration-500`}
              style={{
                width: `${Math.min(
                  percentage,
                  100
                )}%`,
              }}
            />
          </div>

          <div className="flex justify-between mt-3 text-sm">
            <span className="text-slate-500">
              {formatPKR(spent)}
            </span>

            <span className="text-slate-500">
              {formatPKR(budget)}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              {getStatus()}
            </span>

            <span className="text-sm text-slate-500">
              {formatPKR(
                budget - spent
              )}{' '}
              remaining
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default BudgetUsageCard;