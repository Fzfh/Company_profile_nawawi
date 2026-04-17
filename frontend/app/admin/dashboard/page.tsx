'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({ pages: 0, portfolios: 0, services: 0, contacts: 0 });
  const [recentPortfolios, setRecentPortfolios] = useState<any[]>([]);
  const [recentContacts, setRecentContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [pagesRes, portfoliosRes, servicesRes, contactsRes] = await Promise.all([
          fetch('http://localhost:8000/api/pages'),
          fetch('http://localhost:8000/api/portfolios'),
          fetch('http://localhost:8000/api/services'),
          fetch('http://localhost:8000/api/admin/contacts', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch(() => ({ json: () => [] })),
        ]);

        const pagesData = await pagesRes.json();
        const portfoliosData = await portfoliosRes.json();
        const servicesData = await servicesRes.json();
        const contactsData = await contactsRes.json();

        const portfolios = portfoliosData.data || [];
        const contacts = contactsData.data || contactsData || [];

        setStats({
          pages: pagesData.data?.length || 0,
          portfolios: portfolios.length,
          services: servicesData.data?.length || 0,
          contacts: contacts.length,
        });

        // Ambil 3 portofolio terbaru (berdasarkan ID terbesar)
        setRecentPortfolios(portfolios.slice(-3).reverse());
        // Ambil 3 pesan kontak terbaru
        setRecentContacts(contacts.slice(-3).reverse());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch('http://localhost:8000/api/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
    }
    localStorage.removeItem('token');
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#111111]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans">
      {/* Navbar dashboard sederhana */}
      <div className="bg-cream border-b border-[#D6C7B0]/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-[#D6C7B0] rounded-full"></div>
            <h1 className="text-xl font-bold text-[#111111]">Dashboard KALCER</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistik Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-[#D6C7B0] hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Halaman</p>
                <p className="text-3xl font-bold text-[#111111] mt-1">{stats.pages}</p>
              </div>
              <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <Link href="/admin/pages" className="text-sm text-[#111111] hover:text-[#D6C7B0] mt-3 inline-block font-medium">
              Kelola →
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-[#D6C7B0] hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Portofolio</p>
                <p className="text-3xl font-bold text-[#111111] mt-1">{stats.portfolios}</p>
              </div>
              <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <Link href="/admin/portfolios" className="text-sm text-[#111111] hover:text-[#D6C7B0] mt-3 inline-block font-medium">
              Kelola →
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-[#D6C7B0] hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Layanan</p>
                <p className="text-3xl font-bold text-[#111111] mt-1">{stats.services}</p>
              </div>
              <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <Link href="/admin/services" className="text-sm text-[#111111] hover:text-[#D6C7B0] mt-3 inline-block font-medium">
              Kelola →
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-[#D6C7B0] hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Pesan Kontak</p>
                <p className="text-3xl font-bold text-[#111111] mt-1">{stats.contacts}</p>
              </div>
              <svg className="w-8 h-8 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <Link href="/admin/contacts" className="text-sm text-[#111111] hover:text-[#D6C7B0] mt-3 inline-block font-medium">
              Lihat →
            </Link>
          </div>
        </div>

        {/* Dua kolom: Portofolio terbaru & Pesan terbaru */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Portfolios */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-[#111111] text-lg">Koleksi Terbaru</h2>
              <Link href="/admin/portfolios" className="text-xs text-[#D6C7B0] hover:underline">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentPortfolios.length === 0 ? (
                <p className="p-6 text-gray-500 text-sm">Belum ada koleksi.</p>
              ) : (
                recentPortfolios.map((item) => (
                  <div key={item.id} className="px-6 py-4 hover:bg-[#F9F9F9] transition">
                    <p className="font-medium text-[#111111]">{item.title}</p>
                    <p className="text-sm text-gray-500 line-clamp-1 mt-1">{item.description}</p>
                    <p className="text-xs text-[#D6C7B0] mt-2">
                      {item.project_date ? new Date(item.project_date).toLocaleDateString('id-ID') : 'Baru'}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Contact Messages */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-[#111111] text-lg">Pesan Masuk Terbaru</h2>
              <Link href="/admin/contacts" className="text-xs text-[#D6C7B0] hover:underline">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentContacts.length === 0 ? (
                <p className="p-6 text-gray-500 text-sm">Belum ada pesan.</p>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="px-6 py-4 hover:bg-[#F9F9F9] transition">
                    <p className="font-medium text-[#111111]">{contact.name}</p>
                    <p className="text-sm text-gray-500 truncate">{contact.message}</p>
                    <p className="text-xs text-[#D6C7B0] mt-1">{contact.email}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Catatan aktivitas / ringkasan cepat */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="font-bold text-[#111111] text-lg mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Informasi Cepat
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-3 p-3 bg-[#F9F9F9] rounded-xl">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Sistem berjalan normal</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#F9F9F9] rounded-xl">
              <span className="w-2 h-2 bg-[#D6C7B0] rounded-full"></span>
              <span>Total koleksi: {stats.portfolios}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#F9F9F9] rounded-xl">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span>Pesan belum dibaca: {stats.contacts}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}