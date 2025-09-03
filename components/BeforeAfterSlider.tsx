import React, { useState, useRef, useCallback, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

const HandleIcon: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#06552E] transition-transform duration-200 transform group-hover:scale-110">
        <path d="M8 17.5L12 21.5L16 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 6.5L12 2.5L16 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ beforeImage, afterImage }) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);

    const handleMove = useCallback((clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPosition(percent);
    }, []);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        isDragging.current = true;
    };
    
    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        isDragging.current = true;
    };

    const handleMouseUp = useCallback(() => {
        isDragging.current = false;
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging.current) return;
        handleMove(e.clientX);
    }, [handleMove]);
    
    const handleTouchMove = useCallback((e: TouchEvent) => {
        if (!isDragging.current) return;
        handleMove(e.touches[0].clientX);
    }, [handleMove]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('touchmove', handleTouchMove);
        document.addEventListener('touchend', handleMouseUp);
        
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('touchmove', handleTouchMove);
            document.removeEventListener('touchend', handleMouseUp);
        };
    }, [handleMouseMove, handleMouseUp, handleTouchMove]);

    return (
        <div className="w-full aspect-w-4 aspect-h-3 bg-gray-200 rounded-xl overflow-hidden shadow-lg before-after-slider">
            <div
                ref={containerRef}
                data-testid="container"
                className="select-none"
                style={{ cursor: isDragging.current ? 'ew-resize' : 'default' }}
            >
                <img
                    src={beforeImage}
                    alt="Asli"
                    data-testid="after-image"
                    className="pointer-events-none"
                    draggable={false}
                />
                <div
                    data-testid="before-image-wrapper"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`}}
                >
                    <img
                        src={afterImage}
                        alt="Hasil"
                        data-testid="before-image"
                        className="pointer-events-none"
                        draggable={false}
                    />
                </div>
                <div
                    data-testid="divider"
                    style={{ left: `${sliderPosition}%`, transform: `translateX(-50%)` }}
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleTouchStart}
                    className="group"
                >
                    <div data-testid="handle">
                        <HandleIcon/>
                    </div>
                </div>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(parseFloat(e.target.value))}
                    className="sr-only"
                    aria-label="Slider Sebelum dan Sesudah"
                />
            </div>
        </div>
    );
};
