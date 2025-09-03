import React, { useState, useCallback } from 'react';
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB, ALLOWED_FILE_TYPES } from '../constants';

interface DropZoneProps {
    onImageChange: (file: File) => void;
    showToast: (message: string, type: 'error' | 'success') => void;
}

const FileIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const DropZone: React.FC<DropZoneProps> = ({ onImageChange, showToast }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileValidation = useCallback((file: File) => {
        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
            showToast('Format file tidak valid. Silakan gunakan JPG, PNG, atau WebP.', 'error');
            return false;
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
            showToast(`Ukuran file terlalu besar. Ukuran maksimal adalah ${MAX_FILE_SIZE_MB} MB.`, 'error');
            return false;
        }
        return true;
    }, [showToast]);

    const handleFileSelect = useCallback((files: FileList | null) => {
        if (files && files.length > 0) {
            const file = files[0];
            if (handleFileValidation(file)) {
                onImageChange(file);
            }
        }
    }, [handleFileValidation, onImageChange]);

    const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileSelect(e.dataTransfer.files);
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 md:mt-12">
            <div
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDragOver={onDragOver}
                onDrop={onDrop}
                className={`relative block w-full border-2 ${isDragging ? 'border-[#D76EA3] bg-pink-50' : 'border-gray-300'} border-dashed rounded-xl p-12 text-center hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D76EA3] transition-colors duration-200 bg-white`}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept={ALLOWED_FILE_TYPES.join(',')}
                    onChange={(e) => handleFileSelect(e.target.files)}
                    aria-label="Unggah gambar"
                />
                <div className="flex flex-col items-center">
                    <FileIcon />
                    <span className="mt-2 block text-sm font-semibold text-gray-900">
                        <span className="text-[#06552E]">Klik untuk unggah</span> atau seret dan lepas
                    </span>
                    <p className="mt-1 text-xs text-gray-500">
                        Maks {MAX_FILE_SIZE_MB}MB &bull; JPG, PNG, WebP &bull; Proses lokal
                    </p>
                </div>
            </div>
        </div>
    );
};
