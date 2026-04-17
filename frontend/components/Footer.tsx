// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#D6C7B0] border-t border-[#D6C7B0]/20">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-8 bg-[#D6C7B0] rounded-full"></div>
              <span className="text-2xl font-black tracking-tight text-white">
                KALCER
              </span>
            </div>
            <p className="text-sm text-[#D6C7B0]/70 leading-relaxed">
              Gerakan mode Jakarta. Berani, autentik, tak lekang zaman. 
              Dari jalanan ke panggung dunia.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="text-xs text-[#D6C7B0]/50">Est. 2020</span>
              <span className="text-xs text-[#D6C7B0]/50">•</span>
              <span className="text-xs text-[#D6C7B0]/50">Jakarta Selatan</span>
            </div>
          </div>

          {/* Kolom 2 - Explore */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition duration-200">Beranda</Link></li>
              <li><Link href="/about" className="hover:text-white transition duration-200">Tentang Kami</Link></li>
              <li><Link href="/services" className="hover:text-white transition duration-200">Layanan</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition duration-200">Koleksi</Link></li>
              <li><Link href="/contact" className="hover:text-white transition duration-200">Kontak</Link></li>
            </ul>
          </div>

          {/* Kolom 3 - Kontak & Sosmed */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Connect</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:hello@kalcer.com" className="hover:text-white transition">hello@kalcer.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="https://wa.me/6281234567890" className="hover:text-white transition">+62 812-3456-7890</a>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#D6C7B0] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>SCBD, Jakarta Selatan 12190</span>
              </li>
            </ul>
          </div>

          {/* Kolom 4 - Social Media Icons + Newsletter CTA */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Ikuti Kami</h3>
            <div className="flex gap-4 mb-6">
              <a href="https://instagram.com/kalcer" target="_blank" rel="noopener noreferrer" className="text-[#D6C7B0] hover:text-white transition transform hover:scale-110 duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="https://tiktok.com/@kalcer" target="_blank" rel="noopener noreferrer" className="text-[#D6C7B0] hover:text-white transition transform hover:scale-110 duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.49-.05-2.97-.45-4.3-1.17-.96-.52-1.81-1.19-2.54-1.99v6.96c.02 2.05-1.26 3.98-3.19 4.82-1.93.84-4.15.47-5.64-.86-1.49-1.33-2.14-3.46-1.62-5.36.52-1.9 2.13-3.36 4.06-3.67.66-.1 1.34-.03 1.98.19v3.04c-.29-.08-.6-.11-.9-.09-1.03.06-1.98.58-2.57 1.41-.59.83-.79 1.9-.53 2.9.26 1 .99 1.85 1.96 2.28.97.43 2.08.37 2.99-.18.91-.55 1.51-1.51 1.59-2.59.03-.57.03-1.14.03-1.71.01-5.46-.02-10.91.02-16.37z"/>
                </svg>
              </a>
              <a href="https://twitter.com/kalcer" target="_blank" rel="noopener noreferrer" className="text-[#D6C7B0] hover:text-white transition transform hover:scale-110 duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
            <p className="text-xs text-[#D6C7B0]/60 mt-2">
              Tag <span className="text-white">#KALCER</span> untuk dipromosikan
            </p>
          </div>
        </div>

        {/* Copyright line dengan desain baru */}
        <div className="border-t border-[#D6C7B0]/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-[#D6C7B0]/50">
          <p>&copy; {new Date().getFullYear()} KALCER. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
            <Link href="/contact" className="hover:text-white transition">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}