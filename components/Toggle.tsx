import React from 'react';

interface ToggleProps {
    label: string;
    enabled: boolean;
    onChange: (enabled: boolean) => void;
    isBeta?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ label, enabled, onChange, isBeta }) => {
    return (
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
            <span className="text-sm font-medium text-gray-900 flex items-center">
                {label}
                {isBeta && <span className="ml-2 text-xs font-semibold text-white bg-[#D76EA3] px-1.5 py-0.5 rounded-full">BETA</span>}
            </span>
            <button
                type="button"
                onClick={() => onChange(!enabled)}
                className={`${enabled ? 'bg-[#06552E]' : 'bg-gray-300'}
                    relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#D76EA3] focus:ring-offset-2 focus:ring-offset-gray-50`}
                role="switch"
                aria-checked={enabled}
            >
                <span className="sr-only">Gunakan Pengaturan</span>
                <span
                    aria-hidden="true"
                    className={`${enabled ? 'translate-x-5' : 'translate-x-0'}
                        pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                />
            </button>
        </div>
    );
};
