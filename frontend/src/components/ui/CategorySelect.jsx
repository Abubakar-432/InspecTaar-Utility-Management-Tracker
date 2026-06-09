import { Listbox } from '@headlessui/react';
import { FiCheck, FiChevronDown } from 'react-icons/fi';

const CategorySelect = ({
  value,
  onChange,
  options,
}) => {
  return (
    <Listbox
      value={value}
      onChange={onChange}
    >
      <div className="relative">
        <Listbox.Button className="w-full border border-slate-300 rounded-xl p-4 bg-white flex items-center justify-between focus:ring-2 focus:ring-blue-500">
          <span>{value}</span>

          <FiChevronDown />
        </Listbox.Button>

        <Listbox.Options className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
          {options.map((option) => (
            <Listbox.Option
              key={option}
              value={option}
              className={({ active }) =>
                `cursor-pointer px-4 py-3 flex items-center justify-between ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : ''
                }`
              }
            >
              {({ selected }) => (
                <>
                  <span>{option}</span>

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

export default CategorySelect;