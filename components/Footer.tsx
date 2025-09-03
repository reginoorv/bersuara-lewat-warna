import React from 'react';

const PrivacyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
  </svg>
);


export const Footer: React.FC = () => {
    return (
        <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-24 pb-8">
            <div className="border-t border-gray-200 pt-8 flex items-center justify-center">
                <PrivacyIcon />
                <p className="text-sm text-gray-600 text-center">
                    <b>Privasi Utama:</b> Semua pemrosesan gambar terjadi secara lokal di perangkat Anda. Tidak ada data yang diunggah.
                </p>
            </div>
        </footer>
    );
};
