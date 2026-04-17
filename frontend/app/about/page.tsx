// app/about/page.tsx
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section dengan foto outfit kalcer Jakarta modern */}
      <section className="relative w-full bg-[#111111] py-20 md:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&q=80')", // foto streetwear modern
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Tentang Kami</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-[#D6C7B0]">
            Gerakan mode Jakarta yang berani, autentik, dan tak lekang zaman.
          </p>
        </div>
      </section>

      {/* Konten Utama */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">
              Filosofi Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">
              Jaksel Vibe, Global Class
            </h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-[#111111] font-semibold">
              Bukan sekadar pakaian. Ini pernyataan. Kami lahir dari denyut kota, dari semangat anak muda yang ingin tampil beda tanpa kehilangan akar.
            </p>
            <p>
              Sebagai brand outfit asli Jakarta, kami menggabungkan garis tegas, potongan oversized, dan sentuhan detail yang hanya dimengerti oleh mereka yang hidup di ibu kota. Setiap koleksi adalah cerminan dari dinamika, kreativitas, dan kebebasan berekspresi.
            </p>
            <p>
              Didirikan pada tahun 2020, kami tumbuh bersama komunitas. Dari SCBD hingga senja di PIK, dari geng motor ke studio rekaman — kami ada untuk mereka yang berani berbeda. Tanpa menggembar-gemborkan tradisi, kami tetap menghormati akar, tapi dengan cara yang baru: keren, modern, dan tanpa kompromi.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="w-full py-20 bg-[#F9F9F9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">
              Arahan Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">
              Visi & Misi
            </h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#111111] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3L6 6M9 12L6 9M18 6L15 9M21 21L18 18M12 9V6M9 12H6M18 12H15M12 18V15M12 12L9 15M12 12L15 9M12 12L12 15M12 12L15 15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#111111] mb-3">Visi</h3>
              <p className="text-gray-600 leading-relaxed">
                Menjadi ikon mode urban Indonesia yang dikenal di Asia Tenggara, menginspirasi generasi muda untuk berani mengekspresikan jati diri melalui fashion yang berkualitas dan berkarakter.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#111111] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#111111] mb-3">Misi</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Menciptakan koleksi terbatas yang selalu menjadi perbincangan.</li>
                <li>Berkolaborasi dengan desainer lokal, musisi, dan seniman jalanan.</li>
                <li>Menggunakan bahan berkualitas tinggi dengan proses produksi etis.</li>
                <li>Membangun komunitas offline dan online yang solid di seluruh kota besar.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai-Nilai Kami */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">
              Prinsip Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">
              Nilai-Nilai Kami
            </h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group bg-[#F9F9F9] rounded-2xl p-8 transition-all hover:shadow-md">
              <div className="w-20 h-20 bg-[#111111] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                <svg className="w-10 h-10 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">Keberanian</h3>
              <p className="text-gray-600">
                Berani tampil beda, berani mendobrak norma, berani jadi diri sendiri. Fashion adalah senjata kami.
              </p>
            </div>
            <div className="text-center group bg-[#F9F9F9] rounded-2xl p-8 transition-all hover:shadow-md">
              <div className="w-20 h-20 bg-[#111111] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                <svg className="w-10 h-10 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">Kualitas Tanpa Toleransi</h3>
              <p className="text-gray-600">
                Dari jahitan hingga bahan, kami tidak kompromi. Setiap produk melalui kontrol ketat agar layak dipakai di mana pun.
              </p>
            </div>
            <div className="text-center group bg-[#F9F9F9] rounded-2xl p-8 transition-all hover:shadow-md">
              <div className="w-20 h-20 bg-[#111111] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                <svg className="w-10 h-10 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">Komunitas</h3>
              <p className="text-gray-600">
                Kami dibangun oleh dan untuk anak muda. Setiap kolaborasi, setiap acara adalah ruang bersama untuk berkembang.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}