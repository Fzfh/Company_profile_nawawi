// app/services/page.tsx
import api from "@/lib/api";
import Link from "next/link";

async function getServices() {
  try {
    const res = await api.get("/services");
    return res.data.data || [];
  } catch (error) {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section dengan foto outfit kalcer Jakarta modern */}
      <section className="relative w-full bg-[#111111] py-20 md:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&q=80')",
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Layanan Eksklusif
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-[#D6C7B0]">
            Dari konsultasi gaya hingga koleksi private custom — kami hadir untuk elevate style kamu.
          </p>
        </div>
      </section>

      {/* Daftar Layanan */}
      <section className="w-full py-20 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 flex flex-col overflow-hidden"
              >
                <div className="h-1 w-full bg-[#111111]"></div>
                <div className="p-8 text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-[#111111] rounded-full flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110 duration-300">
                    {service.icon ? (
                      <span className="text-[#D6C7B0] text-3xl">{service.icon}</span>
                    ) : (
                      <svg className="w-10 h-10 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-[#111111] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artikel Statis Pendukung */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">
              Komitmen Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">
              Mengapa Memilih Layanan Kami?
            </h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p>
              Kami tidak sekadar menjual pakaian. Kami menawarkan pengalaman, gaya hidup, dan statement. Setiap layanan dirancang untuk anak muda urban yang mengerti bahwa penampilan adalah investasi.
            </p>
            <p>
              Dari personal shopper hingga custom made untuk acara spesial, tim kreatif kami siap membantu Anda tampil beda. Kami juga rutin mengadakan workshop styling dan kolaborasi dengan desainer lokal.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">50+</div>
                <div className="text-gray-600">Kolaborasi Desainer</div>
              </div>
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">15+</div>
                <div className="text-gray-600">Event Eksklusif per Tahun</div>
              </div>
              <div className="p-4 bg-[#F9F9F9] rounded-xl">
                <div className="text-3xl font-bold text-[#111111]">100%</div>
                <div className="text-gray-600">Kepuasan Klien Premium</div>
              </div>
            </div>
            <p>
              Siap untuk tampil beda? Jelajahi layanan kami dan temukan gaya yang paling mencerminkan dirimu.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}