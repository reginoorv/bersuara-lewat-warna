import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { DropZone } from './components/DropZone';
import { EditorView } from './components/EditorView';
import { InfoSection } from './components/InfoSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { DEFAULT_CONTROLS } from './constants';
import type { ControlSettings, ToastMessage } from './types';
import { useImageProcessor } from './hooks/useImageProcessor';

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<File | null>(null);
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
    const [controls, setControls] = useState<ControlSettings>(DEFAULT_CONTROLS);
    const [toast, setToast] = useState<ToastMessage | null>(null);

    const { processedImageUrl, isProcessing, jpgQuality, setJpgQuality } = useImageProcessor(originalImageUrl, controls);

    useEffect(() => {
        if (originalImage) {
            const url = URL.createObjectURL(originalImage);
            setOriginalImageUrl(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [originalImage]);

    const handleImageChange = useCallback((file: File | null) => {
        if (!file) {
            setOriginalImage(null);
            setOriginalImageUrl(null);
            setControls(DEFAULT_CONTROLS);
            return;
        }
        setOriginalImage(file);
        setToast({ id: Date.now(), message: 'Gambar berhasil dimuat!', type: 'success' });
    }, []);

    const showToast = useCallback((message: string, type: 'success' | 'error') => {
        setToast({ id: Date.now(), message, type });
    }, []);

    const handleReset = useCallback(() => {
        handleImageChange(null);
    }, [handleImageChange]);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header onReset={handleReset} hasImage={!!originalImage} />
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {!originalImage || !originalImageUrl ? (
                    <div className="text-center">
                         <div className="max-w-3xl mx-auto">
                            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                                Bersuara Lewat Warna
                            </h1>
                            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                                Ubah fotomu dengan efek duotone <b className="font-semibold text-[#D76EA3]">Brave Pink</b> × <b className="font-semibold text-[#06552E]">Hero Green</b>. Cepat, privat, dan semua diproses secara lokal di browsermu.
                            </p>
                        </div>
                        <DropZone onImageChange={handleImageChange} showToast={showToast} />
                    </div>
                ) : (
                    <EditorView
                        originalImageUrl={originalImageUrl}
                        processedImageUrl={processedImageUrl}
                        isProcessing={isProcessing}
                        controls={controls}
                        setControls={setControls}
                        originalFileName={originalImage.name}
                        jpgQuality={jpgQuality}
                        setJpgQuality={setJpgQuality}
                    />
                )}
                <InfoSection />
            </main>
            <Footer />
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    );
};

export default App;
