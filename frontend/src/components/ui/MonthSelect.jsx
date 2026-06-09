import { Listbox } from '@headlessui/react';
import {
  FiCheck,
  FiChevronDown,
} from 'react-icons/fi';

const MonthSelect = ({
  value,
  onChange,
}) => {
  const months = [];

  const currentYear =
    new Date().getFullYear();

  for (
    let year = currentYear - 1;
    year <= currentYear + 2;
    year++
  ) {
    for (
      let month = 1;
      month <= 12;
      month++
    ) {
      months.push(
        `${year}-${String(
          month
        ).padStart(2, '0')}`
      );
    }
  }

  return (
    <Listbox
      value={value}
      onChange={onChange}
    >
      <div className="relative">
        <Listbox.Button className="w-full border border-slate-300 rounded-xl p-4 bg-white flex items-center justify-between focus:ring-2 focus:ring-blue-500 outline-none">
          <span>
            {value ||
              'Select Billing Month'}
          </span>

          <FiChevronDown />
        </Listbox.Button>

        <Listbox.Options className="absolute z-50 mt-2 max-h-64 overflow-y-auto w-full bg-white border border-slate-200 rounded-xl shadow-2xl">
          {months.map((month) => (
            <Listbox.Option
              key={month}
              value={month}
              className={({ active }) =>
                `cursor-pointer px-4 py-3 flex items-center justify-between ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700'
                }`
              }
            >
              {({ selected }) => (
                <>
                  <span>{month}</span>

                  {selected && (
                    <FiCheck />
                  )}
                </>
              )}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    </Listbox>
  );
};

export default MonthSelect;