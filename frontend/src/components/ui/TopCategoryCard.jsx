// No imports needed

const formatPKR = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount || 0);

const TopCategoryCard = ({
  category,
  amount,
}) => {
  const getCategoryConfig = () => {
    switch (category) {
      case 'Electricity':
        return {
          icon: '⚡',
          color:
            'bg-yellow-100 text-yellow-700',
        };

      case 'Water':
        return {
          icon: '💧',
          color:
            'bg-blue-100 text-blue-700',
        };

      case 'Gas':
        return {
          icon: '🔥',
          color:
            'bg-orange-100 text-orange-700',
        };

      case 'Internet':
        return {
          icon: '📶',
          color:
            'bg-purple-100 text-purple-700',
        };

      default:
        return {
          icon: '📊',
          color:
            'bg-slate-100 text-slate-700',
        };
    }
  };

  if (!category) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <p className="text-slate-500 text-sm">
          Top Category
        </p>

        <div className="mt-4">
          <p className="font-medium text-slate-700">
            No Expenses Yet
          </p>

          <p className="text-sm text-slate-500 mt-1">
            Create your first expense
            to see spending insights.
          </p>
        </div>
      </div>
    );
  }

  const config =
    getCategoryConfig();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <p className="text-slate-500 text-sm">
        Top Category
      </p>

      <div className="mt-4">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${config.color}`}
        >
          <span>
            {config.icon}
          </span>

          {category}
        </span>

        <h3 className="text-3xl font-bold text-slate-800 mt-4">
          {formatPKR(amount)}
        </h3>

        <p className="text-sm text-slate-500 mt-2">
          Highest spending category
        </p>
      </div>
    </div>
  );
};

export default TopCategoryCard;