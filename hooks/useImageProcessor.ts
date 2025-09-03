import { useState, useEffect, useCallback } from 'react';
import type { ControlSettings, RGB } from '../types';
import { BRAVE_PINK, HERO_GREEN } from '../constants';

// Fast box blur algorithm
const boxBlur = (imageData: ImageData, radius: number) => {
    const { data, width, height } = imageData;
    if (radius === 0) return;
    const new_data = new Uint8ClampedArray(data.length);
    const r = Math.round(radius);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let r_acc = 0, g_acc = 0, b_acc = 0, count = 0;
            for (let j = -r; j <= r; j++) {
                for (let i = -r; i <= r; i++) {
                    const current_x = x + i;
                    const current_y = y + j;
                    if (current_x >= 0 && current_x < width && current_y >= 0 && current_y < height) {
                        const index = (current_y * width + current_x) * 4;
                        r_acc += data[index];
                        g_acc += data[index + 1];
                        b_acc += data[index + 2];
                        count++;
                    }
                }
            }
            const index = (y * width + x) * 4;
            new_data[index] = r_acc / count;
            new_data[index + 1] = g_acc / count;
            new_data[index + 2] = b_acc / count;
            new_data[index + 3] = data[index + 3];
        }
    }
    imageData.data.set(new_data);
};


export const useImageProcessor = (
    imageUrl: string | null,
    controls: ControlSettings
) => {
    const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [jpgQuality, setJpgQuality] = useState(0.92);

    const processImage = useCallback((img: HTMLImageElement, currentControls: ControlSettings) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        if (currentControls.softness > 0) {
            const blurRadius = (currentControls.softness / 100) * 5; // Max blur radius of 5px
            boxBlur(originalImageData, blurRadius);
        }
        
        const processedImageData = ctx.createImageData(canvas.width, canvas.height);

        const { data: originalData } = originalImageData;
        const { data: processedData } = processedImageData;

        const { intensity, balance, contrast, exposure, dithering, invert, skinPreserve } = currentControls;
        
        const ditherMatrix = [[0, 128], [192, 64]];

        const shadowColor: RGB = invert ? BRAVE_PINK : HERO_GREEN;
        const highlightColor: RGB = invert ? HERO_GREEN : BRAVE_PINK;
        
        for (let i = 0; i < originalData.length; i += 4) {
            const r = originalData[i];
            const g = originalData[i + 1];
            const b = originalData[i + 2];

            let y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            
            y *= Math.pow(2, exposure);

            y = ((y / 255.0 - 0.5) * (1 + contrast / 50)) + 0.5;
            y *= 255;
            
            if (dithering) {
                const x_d = (i / 4) % canvas.width;
                const y_d = Math.floor((i / 4) / canvas.width);
                y += (ditherMatrix[x_d % 2][y_d % 2] - 128) / 8;
            }
            
            y = Math.max(0, Math.min(255, y));

            const balanceShift = 127.5 + balance;
            const t = Math.max(0, Math.min(1, y / 255));

            let mix;
            if (t < (balanceShift / 255)) {
                mix = (t / (balanceShift / 255)) * 0.5;
            } else {
                mix = 0.5 + ((t - (balanceShift / 255)) / (1 - (balanceShift / 255))) * 0.5;
            }
            mix = Math.max(0, Math.min(1, mix));
            
            const newR = shadowColor.r * (1 - mix) + highlightColor.r * mix;
            const newG = shadowColor.g * (1 - mix) + highlightColor.g * mix;
            const newB = shadowColor.b * (1 - mix) + highlightColor.b * mix;

            let skinFactor = 0;
            if(skinPreserve) {
               const isSkin = (r > 95 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 15 && Math.max(r,g,b) - Math.min(r,g,b) > 15);
               if(isSkin) {
                   skinFactor = 0.75;
               }
            }

            const finalIntensity = intensity / 100.0 * (1 - skinFactor);

            processedData[i] = r * (1 - finalIntensity) + newR * finalIntensity;
            processedData[i + 1] = g * (1 - finalIntensity) + newG * finalIntensity;
            processedData[i + 2] = b * (1 - finalIntensity) + newB * finalIntensity;
            processedData[i + 3] = originalData[i + 3];
        }
        
        ctx.putImageData(processedImageData, 0, 0);
        
        return canvas.toDataURL('image/jpeg', jpgQuality);
    }, [jpgQuality]);

    useEffect(() => {
        if (!imageUrl) {
            setProcessedImageUrl(null);
            return;
        }

        let isCancelled = false;
        
        const worker = () => {
            setIsProcessing(true);

            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.src = imageUrl;
            
            img.onload = () => {
                if (isCancelled) return;
                
                const resultUrl = processImage(img, controls);

                if (!isCancelled) {
                    setProcessedImageUrl(resultUrl);
                    setIsProcessing(false);
                }
            };
            
            img.onerror = () => {
                if (!isCancelled) {
                    setIsProcessing(false);
                }
            };
        };

        const debounceTimer = setTimeout(() => {
            requestAnimationFrame(worker);
        }, 150);

        return () => {
            isCancelled = true;
            clearTimeout(debounceTimer);
        };
    }, [imageUrl, controls, processImage]);

    return { processedImageUrl, isProcessing, jpgQuality, setJpgQuality };
};
