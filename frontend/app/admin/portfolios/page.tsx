'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

export default function AdminPortfolios() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const res = await api.get('/portfolios');
      setPortfolios(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus koleksi ini?')) {
      try {
        await api.delete(`/admin/portfolios/${id}`);
        fetchPortfolios();
      } catch (error) {
        alert('Gagal menghapus');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D6C7B0]"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header dengan aksen beige */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#111111]">Koleksi</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua koleksi outfit</p>
        </div>
        <Link
          href="/admin/portfolios/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white rounded-xl hover:bg-[#2a2a2a] transition shadow-sm text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Koleksi
        </Link>
      </div>

      {/* Grid card dengan foto besar */}
      {portfolios.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#D6C7B0]/20 p-12 text-center">
          <p className="text-gray-500">Belum ada koleksi. Klik tombol "Tambah Koleksi" untuk memulai.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((item: any) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#D6C7B0]/30"
            >
              {/* Area gambar dengan rasio 4:3 dan foto lebih besar */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
                {/* Badge tanggal jika ada */}
                {item.project_date && (
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                    {new Date(item.project_date).toLocaleDateString('id-ID')}
                  </div>
                )}
              </div>

              {/* Konten teks */}
              <div className="p-5">
                <h2 className="text-xl font-bold text-[#111111] line-clamp-1">{item.title}</h2>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">{item.description}</p>

                {/* Tombol aksi */}
                <div className="flex justify-end gap-3 mt-5 pt-3 border-t border-gray-100">
                  <Link
                    href={`/admin/portfolios/edit/${item.id}`}
                    className="text-sm font-medium text-[#111111] hover:text-[#D6C7B0] transition flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-sm font-medium text-red-600 hover:text-red-800 transition flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}