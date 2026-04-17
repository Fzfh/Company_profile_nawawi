'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditService() {
  const router = useRouter();
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchService = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/services/${id}`);
        if (!res.ok) throw new Error('Gagal memuat data');
        const data = await res.json();
        const service = data.data;
        setTitle(service.title || '');
        setDescription(service.description || '');
        setIcon(service.icon || '');
      } catch (err: any) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };
    fetchService();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8000/api/admin/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, icon: icon || null })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Gagal update');
      }

      if (res.ok) {
        // Tambah log update
        const newLog = {
          id: Date.now().toString(),
          action: 'update',
          serviceTitle: title,
          timestamp: new Date().toISOString(),
          user: 'Admin'
        };
        const existing = JSON.parse(localStorage.getItem('service_activity_logs') || '[]');
        const updated = [newLog, ...existing].slice(0, 20);
        localStorage.setItem('service_activity_logs', JSON.stringify(updated));
        
        router.push('/admin/services');
      }

      router.push('/admin/services');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Ikon rekomendasi untuk dipilih
  const iconSuggestions = ['✨', '👔', '👗', '🧥', '👟', '🕶️', '💼', '🎩', '⌚', '💍'];

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D6C7B0]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D6C7B0]/20">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-7 bg-[#D6C7B0] rounded-full"></div>
            <h1 className="text-2xl font-bold text-[#111111]">Edit Layanan</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 ml-3">Perbarui detail layanan premium</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          {/* Judul Layanan */}
          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Judul Layanan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
              placeholder="Contoh: Stylist Personal"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Deskripsi <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition resize-none"
              placeholder="Jelaskan detail layanan, manfaat, dan keunggulannya..."
            />
            <p className="text-xs text-gray-400 mt-1">{description.length} karakter</p>
          </div>

          {/* Ikon dengan rekomendasi */}
          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Ikon (opsional)
            </label>
            <input
              type="text"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
              placeholder="✨ atau gunakan emoji / teks"
            />
            <div className="mt-3">
              <p className="text-xs text-gray-500 mb-2">Rekomendasi ikon:</p>
              <div className="flex flex-wrap gap-2">
                {iconSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setIcon(suggestion)}
                    className={`w-10 h-10 rounded-xl border transition-all duration-200 flex items-center justify-center text-xl ${
                      icon === suggestion
                        ? 'border-[#D6C7B0] bg-[#F9F9F9] ring-1 ring-[#D6C7B0]'
                        : 'border-gray-200 hover:border-[#D6C7B0] hover:bg-[#F9F9F9]'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Link
              href="/admin/services"
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#111111] text-white font-medium hover:bg-[#2a2a2a] transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Menyimpan...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Simpan Perubahan
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Live Preview Card */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        <div className="px-6 py-3 bg-[#F9F9F9] border-b border-[#D6C7B0]/10">
          <h3 className="text-sm font-semibold text-[#111111] flex items-center gap-2">
            <svg className="w-4 h-4 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Live Preview
          </h3>
        </div>
        <div className="p-6 flex justify-center">
          <div className="w-80 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all">
            <div className="p-5 text-center">
              <div className="w-16 h-16 bg-[#F9F9F9] rounded-full flex items-center justify-center mx-auto mb-3 text-3xl">
                {icon || '✨'}
              </div>
              <h4 className="text-lg font-bold text-[#111111] mb-2">{title || 'Judul Layanan'}</h4>
              <p className="text-sm text-gray-500 line-clamp-3">{description || 'Deskripsi akan muncul di sini...'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}