
import type { ControlSettings, RGB } from './types';

export const BRAVE_PINK: RGB = { r: 215, g: 110, b: 163 }; // #D76EA3
export const HERO_GREEN: RGB = { r: 6, g: 85, b: 46 }; // #06552E

export const DEFAULT_CONTROLS: ControlSettings = {
    intensity: 85,
    balance: 0,
    contrast: 0,
    exposure: 0,
    softness: 12,
    dithering: false,
    invert: false,
    skinPreserve: false,
};

export const MAX_FILE_SIZE_MB = 25;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
