import React, { useState, useCallback } from 'react';

interface ExportControlsProps {
    processedImageUrl: string | null;
    jpgQuality: number;
    setJpgQuality: (quality: number) => void;
    originalFileName: string;
}

const DownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const CopyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
    <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z" />
  </svg>
);


export const ExportControls: React.FC<ExportControlsProps> = ({ processedImageUrl, jpgQuality, setJpgQuality, originalFileName }) => {
    const [exportFormat, setExportFormat] = useState<'png' | 'jpeg'>('png');
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

    const getFilename = useCallback(() => {
        const date = new Date();
        const timestamp = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}-${date.getHours().toString().padStart(2, '0')}${date.getMinutes().toString().padStart(2, '0')}`;
        const baseName = originalFileName.substring(0, originalFileName.lastIndexOf('.')) || 'gambar';
        return `bersuara-lewat-warna_${baseName}_${timestamp}.${exportFormat === 'jpeg' ? 'jpg' : 'png'}`;
    }, [originalFileName, exportFormat]);

    const handleDownload = useCallback(() => {
        if (!processedImageUrl) return;
        const link = document.createElement('a');
        link.href = processedImageUrl;
        link.download = getFilename();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [processedImageUrl, getFilename, exportFormat, jpgQuality]);

    const handleCopyToClipboard = useCallback(() => {
        if (!processedImageUrl) return;
        fetch(processedImageUrl)
            .then(res => res.blob())
            .then(blob => {
                navigator.clipboard.write([
                    new ClipboardItem({ [blob.type]: blob })
                ]).then(() => {
                    setCopyStatus('copied');
                    setTimeout(() => setCopyStatus('idle'), 2000);
                });
            });
    }, [processedImageUrl, exportFormat, jpgQuality]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-4">Ekspor Gambar</h3>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as 'png' | 'jpeg')}
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-[#D76EA3] focus:border-[#D76EA3] sm:text-sm rounded-lg"
                >
                    <option value="png">PNG</option>
                    <option value="jpeg">JPG</option>
                </select>
            </div>
            {exportFormat === 'jpeg' && (
                <div className="w-full">
                    <label htmlFor="quality" className="block text-sm font-medium text-gray-700 mb-2">
                        Kualitas JPG ({Math.round(jpgQuality * 100)}%)
                    </label>
                    <input
                        id="quality"
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={jpgQuality}
                        onChange={(e) => setJpgQuality(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#06552E]"
                    />
                </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                 <button
                    onClick={handleDownload}
                    disabled={!processedImageUrl}
                    className="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-[#06552E] hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#06552E] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
                >
                    <DownloadIcon />
                    Unduh
                </button>
                 <button
                    onClick={handleCopyToClipboard}
                    disabled={!processedImageUrl}
                    className="w-full inline-flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-semibold rounded-lg shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D76EA3] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                >
                    <CopyIcon/>
                    {copyStatus === 'copied' ? 'Tersalin!' : 'Salin'}
                </button>
            </div>
        </div>
    );
};
