// components/Input.tsx
import React from 'react';

const Input = React.forwardRef(({ label, type = 'text', error, ...props }: any, ref) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        ref={ref}
        type={type}
        {...props}
        className={`w-full px-3 py-1 shadow-lg border  ${
          error ? 'border-red-500' : 'border-gray-500'
        } rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500`}
      />
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
});

export default Input;
