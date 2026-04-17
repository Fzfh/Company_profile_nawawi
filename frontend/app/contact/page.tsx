// app/contact/page.tsx
"use client";

import { useState } from "react";
import api from "@/lib/api";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", form);
      setStatus({ type: "success", message: "Pesan berhasil dikirim. Terima kasih!" });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: "Gagal mengirim pesan. Silakan coba lagi." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section tanpa gambar overlay, hanya teks */}
      <section className="w-full bg-[#111111] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">Hubungi Kami</h1>
          <p className="text-lg md:text-xl text-[#D6C7B0] max-w-2xl mx-auto">
            Ada pertanyaan, kolaborasi, atau sekadar ingin ngobrol? Tim kami siap membantu.
          </p>
        </div>
      </section>

      {/* Form & Info Kontak - Layout dua kolom dengan card premium */}
      <section className="w-full py-20 bg-[#F9F9F9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Bagian Kiri - Info Kontak dengan card elegan */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-[#111111] mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#D6C7B0] rounded-full"></span>
                Informasi Kontak
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <a href="mailto:hello@kalcer.com" className="text-[#111111] hover:text-[#D6C7B0] transition">hello@kalcer.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">WhatsApp</h3>
                    <a href="https://wa.me/6281234567890" className="text-[#111111] hover:text-[#D6C7B0] transition">+62 812-3456-7890</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Alamat Studio</h3>
                    <p className="text-gray-600">SCBD, Jakarta Selatan 12190</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                    <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Ikuti Kami</h3>
                    <div className="flex gap-4 mt-1">
                      <a href="https://instagram.com/kalcer" target="_blank" rel="noopener noreferrer" className="text-[#111111] hover:text-[#D6C7B0] transition">Instagram</a>
                      <a href="https://tiktok.com/@kalcer" target="_blank" rel="noopener noreferrer" className="text-[#111111] hover:text-[#D6C7B0] transition">TikTok</a>
                      <a href="https://twitter.com/kalcer" target="_blank" rel="noopener noreferrer" className="text-[#111111] hover:text-[#D6C7B0] transition">X</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bagian Kanan - Form Kontak (premium, input dengan border hitam/beige) */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-[#111111] mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#D6C7B0] rounded-full"></span>
                Kirim Pesan
              </h2>
              {status.type && (
                <div className={`mb-4 p-3 rounded-lg ${status.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {status.message}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                    placeholder="Nama kamu"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Alamat Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                    placeholder="kamu@example.com"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-1">Pesan</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                    placeholder="Tulis pesan atau pertanyaanmu..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#111111] hover:bg-black text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02] disabled:bg-gray-400 disabled:hover:scale-100"
                >
                  {loading ? "Mengirim..." : "Kirim Pesan"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Artikel Pendukung - Kolaborasi (tema hitam putih beige) */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#D6C7B0] font-semibold tracking-wide uppercase text-sm">Kolaborasi</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111111] mt-2">Mari Bangun Ekosistem Mode yang Lebih Keren</h2>
            <div className="w-20 h-0.5 bg-[#D6C7B0] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-600 mx-auto text-justify leading-relaxed space-y-6">
            <p>
              Kami percaya bahwa mode adalah gerakan kolektif. Makanya, kami selalu terbuka untuk kolaborasi dengan desainer, kreator, brand lokal, dan siapa pun yang punya visi sama: membuat fashion Indonesia makin berkelas.
            </p>
            <p>
              Jangan ragu untuk menghubungi kami, baik untuk diskusi proyek, custom order, atau sekadar ngobrol santai tentang tren terbaru. Setiap pesan akan kami balas dalam waktu 1x24 jam.
            </p>
            <div className="bg-[#F9F9F9] p-6 rounded-xl text-center border border-[#D6C7B0]/20">
              <p className="text-[#111111] font-semibold italic">
                "Gaya itu bukan tentang apa yang kamu pakai, tapi bagaimana kamu membawakan diri."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA kecil - kembali ke beranda */}
      <section className="w-full py-12 bg-[#F9F9F9] text-center border-t border-gray-100">
        <Link href="/" className="text-[#111111] hover:text-[#D6C7B0] font-semibold inline-flex items-center gap-1 transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Beranda
        </Link>
      </section>
    </main>
  );
}