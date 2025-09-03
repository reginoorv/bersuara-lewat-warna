import React from 'react';

interface HeaderProps {
    onReset: () => void;
    hasImage: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, hasImage }) => {
    return (
        <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <span className="text-xl font-bold text-gray-800 tracking-tight">
                           Bersuara Lewat Warna
                        </span>
                    </div>
                    {hasImage && (
                         <button
                            onClick={onReset}
                            className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D76EA3] transition-all"
                        >
                            Mulai Ulang
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
};
