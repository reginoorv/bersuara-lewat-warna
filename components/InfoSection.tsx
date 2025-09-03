import React from 'react';

const ColorCard: React.FC<{ color: string; hex: string; title: string; description: string }> = ({ color, hex, title, description }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.03] transition-transform duration-300">
        <div style={{ backgroundColor: hex }} className="h-28 w-full flex items-center justify-center p-4">
            <div className="text-center">
                 <h4 className="text-2xl font-bold text-white tracking-wider uppercase">{title}</h4>
                 <p className="font-mono text-sm text-white text-opacity-80">{hex}</p>
            </div>
        </div>
        <div className="p-6">
            <p className="text-gray-700">{description}</p>
        </div>
    </div>
);


export const InfoSection: React.FC = () => {
    return (
        <section className="mt-16 md:mt-24 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Kenapa Pink & Hijau?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                Setiap warna membawa kisah tentang keberanian dan harapan.
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
                <ColorCard
                    color="Brave Pink"
                    hex="#D76EA3"
                    title="Brave Pink"
                    description="Warna Brave Pink lahir dari kisah seorang Ibu bernama Ana, yang dengan penuh keberanian berdiri tegak di hadapan aparat. Jilbab pink yang ia kenakan bukan sekadar kain, melainkan simbol keteguhan hati, keberanian perempuan, serta suara perlawanan yang lembut namun tegas. Warna ini menjadi penanda bahwa keberanian bisa hadir dalam wujud yang penuh kasih, dan kekuatan sejati lahir dari ketulusan."
                />
                <ColorCard
                    color="Hero Green"
                    hex="#06552E"
                    title="Hero Green"
                    description="Sementara itu, warna Hero Green terinspirasi dari helm hijau almarhum Affan, seorang driver ojol yang dalam kesehariannya adalah sosok pejuang nafkah untuk keluarga. Kini, helm hijau itu menjelma sebagai simbol harapan, keteguhan, dan penghormatan bagi setiap perjuangan kecil yang sering luput dari perhatian. Warna hijau ini mengingatkan kita bahwa di balik kerja keras sehari-hari, selalu ada keberanian untuk bertahan dan memberi arti."
                />
            </div>
             <p className="mt-12 text-lg font-semibold text-gray-800 max-w-2xl mx-auto">
                Kita semua punya peran. Termasuk bersuara lewat warna.
            </p>
        </section>
    );
};