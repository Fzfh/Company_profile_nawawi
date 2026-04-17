// app/portfolio/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";

// ========== MODAL COMPONENT (Tema Black + White + Beige) ==========
const Modal = ({ isOpen, onClose, title, description, image, date }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
        {image && (
          <div className="relative h-64 w-full overflow-hidden rounded-t-2xl">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-[#111111] mb-2">{title}</h3>
          {date && <p className="text-sm text-gray-500 mb-4">{date}</p>}
          <div
            className="text-gray-600 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <button
            onClick={onClose}
            className="mt-6 w-full bg-[#111111] hover:bg-black text-white font-semibold py-3 px-6 rounded-xl transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== PORTFOLIO ITEM (Gambar + Teks Overlay Blur Hitam) ==========
interface PortfolioItemProps {
  project: any;
  onClick: () => void;
  size?: 'large' | 'medium' | 'small';
}

const PortfolioItem = ({ project, onClick, size = 'small' }: PortfolioItemProps) => {
  let aspectClass = "aspect-[4/3]";
  if (size === 'large') aspectClass = "aspect-[16/9] md:aspect-[21/12]";
  if (size === 'medium') aspectClass = "aspect-[4/5]";

  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 bg-[#111111]"
      onClick={onClick}
    >
      <div className={`${aspectClass} w-full`}>
        <img
          src={project.image || "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800"}
          alt={project.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      {/* Overlay teks di bawah dengan blur hitam */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md py-3 px-4 translate-y-0 transition-transform duration-300 group-hover:py-4">
        <h3 className="text-white font-bold text-lg md:text-xl line-clamp-1">{project.title}</h3>
        <p className="text-white/80 text-sm line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.description}
        </p>
        <div className="text-[#D6C7B0] text-xs font-semibold mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Klik untuk detail →
        </div>
      </div>
    </div>
  );
};

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPortfolios() {
      try {
        const res = await api.get("/portfolios");
        setPortfolios(res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchPortfolios();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#111111]"></div>
      </div>
    );
  }

  // Siapkan data portfolio: large = index 0, medium = index 1, sisanya small
  const largeItem = portfolios[0];
  const mediumItem = portfolios[1];
  const smallItems = portfolios.slice(2);

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section tanpa gambar - hanya teks
      <section className="w-full bg-[#111111] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Koleksi Kami</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-[#D6C7B0]">
            Setiap karya adalah cerita. Dari jalanan Jakarta hingga ke seluruh Indonesia.
          </p>
        </div>
      </section> */}

      {/* Daftar Portofolio dengan Layout Grid Dinamis (Large + Medium + Small) */}
      <section className="w-full py-20 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-8">
            {/* Baris pertama: 1 large + 1 medium (jika ada) */}
            {(largeItem || mediumItem) && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {largeItem && (
                  <div className="lg:col-span-2">
                    <PortfolioItem project={largeItem} onClick={() => setSelectedProject(largeItem)} size="large" />
                  </div>
                )}
                {mediumItem && (
                  <div className="lg:col-span-1">
                    <PortfolioItem project={mediumItem} onClick={() => setSelectedProject(mediumItem)} size="medium" />
                  </div>
                )}
              </div>
            )}

            {/* Baris kedua dan seterusnya: small items dengan grid responsif */}
            {smallItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {smallItems.map((project) => (
                  <PortfolioItem key={project.id} project={project} onClick={() => setSelectedProject(project)} size="small" />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        description={selectedProject?.description}
        image={selectedProject?.image}
        date={selectedProject?.project_date && new Date(selectedProject.project_date).toLocaleDateString("id-ID")}
      />

      {/* Artikel Statis Penjelasan Tambahan (dengan tema baru) */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">Lebih dari Sekadar Mode</h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p>
              Setiap koleksi yang kami hadirkan adalah hasil riset tren, kolaborasi dengan desainer muda berbakat, dan sentuhan gaya khas Jakarta. Kami tidak hanya menjual pakaian, tetapi juga gaya hidup dan kepercayaan diri.
            </p>
            <p>
              Sejak berdiri, kami telah bekerja sama dengan lebih dari 50 kreator konten, desainer independen, dan brand lokal untuk menciptakan produk yang autentik dan berkualitas. Setiap potongan dirancang untuk mereka yang ingin tampil beda dan berani.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">50+</div>
                <div className="text-gray-600">Kolaborasi Kreatif</div>
              </div>
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">10K+</div>
                <div className="text-gray-600">Produk Terjual</div>
              </div>
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">100%</div>
                <div className="text-gray-600">Kepuasan Pelanggan</div>
              </div>
            </div>
            <p>
              Kami mengundang Anda untuk menjelajahi koleksi kami dan temukan gaya yang paling mencerminkan kepribadian Anda.
            </p>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}