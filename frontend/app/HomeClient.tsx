// app/HomeClient.tsx
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

// ========== HOOK SCROLL REVEAL ==========
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const RevealSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ========== FUNGSI KONVERSI TEKS BIASA KE HTML ==========
const formatPlainTextToHtml = (text: string) => {
  if (!text) return '<p class="text-gray-500">Konten kosong</p>';
  // Pisahkan berdasarkan dua newline atau lebih (paragraf)
  const paragraphs = text.split(/\n\s*\n/);
  return paragraphs
    .map((para) => {
      // Ganti newline dalam paragraf dengan <br/>
      const formattedPara = para.replace(/\n/g, '<br/>');
      return `<p class="mb-4 leading-relaxed">${formattedPara}</p>`;
    })
    .join('');
};

// ========== MODAL COMPONENT (ELEGANT THEME) ==========
const Modal = ({ isOpen, onClose, title, description, image }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-sm transition-all">
      <div className="bg-[#F8F3E8] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-[#C9A227]/20">
        {image && (
          <div className="relative h-72 w-full overflow-hidden rounded-t-2xl">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-4">{title}</h3>
          <div className="text-gray-700 leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: description }} />
          <button
            onClick={onClose}
            className="mt-6 w-full bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] font-semibold py-3 px-6 rounded-xl transition"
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
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 bg-[#0F172A]"
      onClick={onClick}
    >
      <div className={`${aspectClass} w-full`}>
        <img
          src={project.image || "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800"}
          alt={project.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md py-3 px-4 translate-y-0 transition-transform duration-300 group-hover:py-4">
        <h3 className="text-white font-bold text-lg md:text-xl line-clamp-1">{project.title}</h3>
        <p className="text-white/80 text-sm line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.description}
        </p>
        <div className="text-[#C9A227] text-xs font-semibold mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Klik untuk detail →
        </div>
      </div>
    </div>
  );
};

// ========== HERO SECTION (SINGLE IMAGE, PREMIUM VIBE) ==========
const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/70 via-[#0F172A]/50 to-[#0F172A]/30" />
      </div>
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="inline-block px-4 py-1 rounded-full bg-[#C9A227]/20 backdrop-blur-sm text-[#C9A227] text-sm font-semibold tracking-wide mb-6 border border-[#C9A227]/40">
            Est. 2024 — Cultural Elegance
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-[#F8F3E8] drop-shadow-lg tracking-tight leading-tight">
           Second Hand, <span className="text-[#C9A227]">First Culture</span>
          </h1>
          <p className="text-lg md:text-2xl mb-8 text-[#F8F3E8]/90 font-light max-w-2xl mx-auto">
            Premium outfit & cultural wear — inspired by tradition, tailored for the visionary.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#C9A227] text-[#0F172A] px-8 py-4 rounded-full font-bold shadow-xl hover:bg-[#B8921F] transition transform hover:scale-105 duration-300"
          >
            Discover Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

// ========== CLIENT COMPONENT ==========
interface HomeClientProps {
  services: any[];
  portfolios: any[];
  allPages: any[];
  aboutFishery: any | null;
}

export default function HomeClient({ services, portfolios, allPages, aboutFishery }: HomeClientProps) {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const largeItem = portfolios[0];
  const mediumItem = portfolios[1];
  const smallItems = portfolios.slice(2);

  return (
    <main className="bg-[#F8F3E8] overflow-hidden font-sans">
      <HeroSection />

      {/* Brand Story Section */}
      {aboutFishery && aboutFishery.content && (
        <RevealSection>
          <section className="w-full py-24 bg-[#F8F3E8]">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center mb-10">
                <span className="text-[#C9A227] font-semibold tracking-wide uppercase text-sm">Our Philosophy</span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-2">Warisan & Inovasi</h2>
                <div className="w-24 h-0.5 bg-[#C9A227] mx-auto mt-5 rounded-full"></div>
              </div>
              <div
                className="prose prose-lg prose-headings:text-[#0F172A] prose-p:text-gray-700 mx-auto text-justify leading-relaxed"
                dangerouslySetInnerHTML={{ __html: formatPlainTextToHtml(aboutFishery.content) }}
              />
            </div>
          </section>
        </RevealSection>
      )}

      {/* Exclusive Services Section */}
      <RevealSection>
        <section className="w-full py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-[#C9A227] font-semibold tracking-wide uppercase text-sm">Layanan Premium</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-2">Keahlian Kami</h2>
              <div className="w-24 h-0.5 bg-[#C9A227] mx-auto mt-5 rounded-full"></div>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Dari rancangan eksklusif hingga konsultasi gaya, kami hadir untuk Anda.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service: any) => (
                <div
                  key={service.id}
                  className="group bg-[#F8F3E8] rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-[#C9A227]/20 hover:border-[#C9A227] text-center hover:-translate-y-2"
                >
                  <div className="w-20 h-20 bg-[#0F172A] rounded-full flex items-center justify-center mx-auto mb-5 text-3xl transition-transform group-hover:scale-110 duration-300">
                    <span className="text-[#C9A227]">{service.icon || "✨"}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Portfolio Section */}
      {portfolios.length > 0 && (
        <RevealSection>
          <section className="w-full py-24 bg-[#F8F3E8]">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-[#C9A227] font-semibold tracking-wide uppercase text-sm">Koleksi Unggulan</span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-2">Karya Terpilih</h2>
                <div className="w-24 h-0.5 bg-[#C9A227] mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Busana & aksesori yang merefleksikan identitas dan keanggunan.</p>
              </div>

              <div className="space-y-8">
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

                {smallItems.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {smallItems.map((project) => (
                      <PortfolioItem key={project.id} project={project} onClick={() => setSelectedProject(project)} size="small" />
                    ))}
                  </div>
                )}
              </div>

              {portfolios.length > 4 && (
                <div className="text-center mt-12">
                  <Link
                    href="/portfolio"
                    className="inline-block bg-[#0F172A] text-[#F8F3E8] px-8 py-3 rounded-full font-semibold hover:bg-[#1E293B] transition transform hover:scale-105 shadow-md border border-[#C9A227]/30"
                  >
                    Jelajahi Semua Karya →
                  </Link>
                </div>
              )}
            </div>
          </section>
        </RevealSection>
      )}

      {/* Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        description={formatPlainTextToHtml(selectedProject?.description || '')}
        image={selectedProject?.image}
      />

      {/* Inspirations & Articles */}
      {allPages.length > 0 && (
        <RevealSection>
          <section className="w-full py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-[#C9A227] font-semibold tracking-wide uppercase text-sm">Inspirasi</span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-2">Jurnal Budaya & Mode</h2>
                <div className="w-24 h-0.5 bg-[#C9A227] mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Wawasan tentang gaya, warisan, dan tren terkini.</p>
              </div>
              <div className="space-y-20">
                {allPages.map((page: any) => (
                  <article key={page.id} className="border-b border-[#C9A227]/20 pb-12 last:border-0">
                    <h3 className="text-3xl font-bold text-[#0F172A] mb-6 text-center">{page.title}</h3>
                    {page.featured_image && (
                      <div className="rounded-2xl overflow-hidden mb-8 shadow-md">
                        <img
                          src={page.featured_image}
                          alt={page.title}
                          className="w-full h-80 object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                    )}
                    <div
                      className="prose prose-lg max-w-none text-gray-700 text-justify leading-relaxed prose-headings:text-[#0F172A] prose-strong:text-[#C9A227]"
                      dangerouslySetInnerHTML={{ __html: formatPlainTextToHtml(page.content) }}
                    />
                  </article>
                ))}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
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