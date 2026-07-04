import React from "react";

const CheckboxQuestion = ({
  question,
  name,
  options,
  selectedOptions,
  onChange,
}) => {
  return (
    <div>
      <h3 className="text-white text-lg font-semibold mb-2">{question}</h3>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <label key={option} className="flex items-center text-gray-300 mb-1">
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={selectedOptions?.includes(option) || false}
              onChange={onChange}
              className="mr-2"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};

export default CheckboxQuestion;
