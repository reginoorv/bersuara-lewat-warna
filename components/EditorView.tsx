import React from 'react';
import type { ControlSettings } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ControlsPanel } from './ControlsPanel';
import { ExportControls } from './ExportControls';

interface EditorViewProps {
    originalImageUrl: string;
    processedImageUrl: string | null;
    isProcessing: boolean;
    controls: ControlSettings;
    setControls: React.Dispatch<React.SetStateAction<ControlSettings>>;
    originalFileName: string;
    jpgQuality: number;
    setJpgQuality: (quality: number) => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
    originalImageUrl,
    processedImageUrl,
    isProcessing,
    controls,
    setControls,
    originalFileName,
    jpgQuality,
    setJpgQuality,
}) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 relative">
                <div className={`absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20 rounded-xl transition-opacity duration-300 ${isProcessing ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <div className="text-center">
                        <svg className="animate-spin h-8 w-8 text-[#06552E] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-2 text-sm font-semibold text-gray-700">Memproses...</p>
                    </div>
                </div>
                <BeforeAfterSlider
                    beforeImage={originalImageUrl}
                    afterImage={processedImageUrl || originalImageUrl}
                />
                 <div aria-live="polite" className="sr-only">
                    {isProcessing ? 'Pemrosesan gambar sedang berlangsung.' : 'Pemrosesan gambar selesai.'}
                </div>
            </div>
            <div className="lg:col-span-2 space-y-6">
                <ControlsPanel controls={controls} setControls={setControls} />
                <ExportControls
                    processedImageUrl={processedImageUrl}
                    jpgQuality={jpgQuality}
                    setJpgQuality={setJpgQuality}
                    originalFileName={originalFileName}
                />
            </div>
        </div>
    );
};
