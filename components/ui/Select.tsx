import { forwardRef, SelectHTMLAttributes } from "react";
import clsx from "clsx";

type Option = {
  value: string;
  label: string;
};

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  required?: boolean;
  options: Option[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      required,
      options,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className="space-y-2">

        {label && (
          <label className="block text-sm font-semibold text-slate-700">
            {label}

            {required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        <select
          ref={ref}
          {...props}
          className={clsx(
            "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 shadow-sm transition-all duration-200",
            "focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none",
            error &&
              "border-red-500 focus:border-red-500 focus:ring-red-200",
            className
          )}
        >
          <option value="">
            -- Select an option --
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}

      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;