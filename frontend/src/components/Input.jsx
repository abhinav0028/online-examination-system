import React from 'react';

const Input = ({ label, id, className = '', ...props }) => {
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-2 text-sm font-medium text-textSecondary">
          {label}
        </label>
      )}
      <input
        id={id}
        className="input-field"
        {...props}
      />
    </div>
  );
};

export default Input;
