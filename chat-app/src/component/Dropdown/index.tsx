import React from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  options: string[];
};

const Dropdown: React.FC<Props> = ({ options }) => {
  return (
    <div className="relative">
      <select className="w-full px-6 py-4 bg-white/50 backdrop-blur-sm border-2 border-white/60 text-gray-800 rounded-2xl font-medium text-lg appearance-none cursor-pointer focus:ring-4 focus:ring-blue-300 focus:outline-none focus:border-blue-400 transition-all hover:bg-white/70 shadow-lg">
        {options &&
          options.length > 0 &&
          options.map((option, index) => (
            <option key={index} value={option.toLowerCase()}>
              {option}
            </option>
          ))}
      </select>
      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-600 pointer-events-none" />
    </div>
  );
};

export default Dropdown;
