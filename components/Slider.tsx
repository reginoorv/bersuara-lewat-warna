import React from 'react';

interface SliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, step, onChange }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <label htmlFor={label} className="block text-sm font-medium text-gray-800">
                    {label}
                </label>
                <span className="text-sm text-gray-600 font-mono bg-gray-100 px-2 py-1 rounded-md">
                    {value.toFixed(label === 'Eksposur' ? 2 : 0)}
                </span>
            </div>
            <input
                id={label}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#06552E]"
                aria-label={label}
            />
        </div>
    );
};
