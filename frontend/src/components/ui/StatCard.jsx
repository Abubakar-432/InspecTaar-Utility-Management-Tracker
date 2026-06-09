import { motion } from 'framer-motion';

const StatCard = ({
  title,
  value,
  icon,
}) => {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.2,
      }}
      className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h3 className="text-2xl font-bold mt-2 text-slate-800">
            {value}
          </h3>
        </div>

        <div className="text-blue-600 text-3xl">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;