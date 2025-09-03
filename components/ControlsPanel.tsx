import React from 'react';
import type { ControlSettings } from '../types';
import { Slider } from './Slider';
import { Toggle } from './Toggle';
import { DEFAULT_CONTROLS } from '../constants';


interface ControlsPanelProps {
    controls: ControlSettings;
    setControls: React.Dispatch<React.SetStateAction<ControlSettings>>;
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({ controls, setControls }) => {
    const handleSliderChange = (name: keyof ControlSettings, value: number) => {
        setControls(prev => ({ ...prev, [name]: value }));
    };

    const handleToggleChange = (name: keyof ControlSettings, checked: boolean) => {
        setControls(prev => ({ ...prev, [name]: checked }));
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <h3 className="text-lg font-bold text-gray-900">Kontrol Efek</h3>
                 <button
                    onClick={() => setControls(DEFAULT_CONTROLS)}
                    className="text-xs font-semibold text-[#06552E] hover:text-[#D76EA3] transition"
                 >
                    Reset Semua
                </button>
            </div>
            <Slider
                label="Intensitas"
                value={controls.intensity}
                min={0}
                max={100}
                step={1}
                onChange={(val) => handleSliderChange('intensity', val)}
            />
            <Slider
                label="Keseimbangan"
                value={controls.balance}
                min={-100}
                max={100}
                step={1}
                onChange={(val) => handleSliderChange('balance', val)}
            />
            <Slider
                label="Kontras"
                value={controls.contrast}
                min={-50}
                max={50}
                step={1}
                onChange={(val) => handleSliderChange('contrast', val)}
            />
            <Slider
                label="Eksposur"
                value={controls.exposure}
                min={-1}
                max={1}
                step={0.05}
                onChange={(val) => handleSliderChange('exposure', val)}
            />
            <Slider
                label="Kelembutan / Buram"
                value={controls.softness}
                min={0}
                max={100}
                step={1}
                onChange={(val) => handleSliderChange('softness', val)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <Toggle
                    label="Dithering"
                    enabled={controls.dithering}
                    onChange={(val) => handleToggleChange('dithering', val)}
                />
                <Toggle
                    label="Balik Palet"
                    enabled={controls.invert}
                    onChange={(val) => handleToggleChange('invert', val)}
                />
                 <Toggle
                    label="Jaga Warna Kulit"
                    enabled={controls.skinPreserve}
                    onChange={(val) => handleToggleChange('skinPreserve', val)}
                    isBeta={true}
                />
            </div>
        </div>
    );
};
