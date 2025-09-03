
export interface ControlSettings {
    intensity: number;
    balance: number;
    contrast: number;
    exposure: number;
    softness: number;
    dithering: boolean;
    invert: boolean;
    skinPreserve: boolean;
}

export interface ToastMessage {
    id: number;
    message: string;
    type: 'success' | 'error';
}

export interface RGB {
    r: number;
    g: number;
    b: number;
}
