'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePortfolio() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    description: '',
    project_date: '',
    image: null as File | null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, image: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setForm({ ...form, image: null });
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('full_description', form.description);
    formData.append('project_date', form.project_date);
    if (form.image) formData.append('image', form.image);

    try {
      const res = await fetch('http://localhost:8000/api/admin/portfolios', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        // Activity log for portfolio (optional, using localStorage)
        const newLog = {
          id: Date.now().toString(),
          action: 'create',
          portfolioTitle: form.title,
          timestamp: new Date().toISOString(),
          user: 'Admin',
        };
        const existing = JSON.parse(localStorage.getItem('portfolio_activity_logs') || '[]');
        const updated = [newLog, ...existing].slice(0, 20);
        localStorage.setItem('portfolio_activity_logs', JSON.stringify(updated));
        router.push('/admin/portfolios');
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Gagal menyimpan');
      }
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#D6C7B0]/20">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-7 bg-[#D6C7B0] rounded-full"></div>
            <h1 className="text-2xl font-bold text-[#111111]">Tambah Koleksi</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 ml-3">Tambahkan koleksi outfit terbaru</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Judul Koleksi <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
              placeholder="Contoh: Summer Vibes 2025"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Deskripsi <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition resize-none"
              placeholder="Ceritakan tentang koleksi ini..."
            />
            <p className="text-xs text-gray-400 mt-1">{form.description.length} karakter</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Tanggal Rilis <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={form.project_date}
              onChange={(e) => setForm({ ...form, project_date: e.target.value })}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Gambar Koleksi <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#111111] file:text-white hover:file:bg-[#2a2a2a] transition"
            />
            {preview && (
              <div className="mt-3">
                <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-lg border border-[#D6C7B0]/30" />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Batal
            </button>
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
                  Simpan Koleksi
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
        <div className="p-6">
          <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            {preview ? (
              <img src={preview} alt="Preview" className="w-full h-56 object-cover" />
            ) : (
              <div className="w-full h-56 bg-gray-100 flex items-center justify-center text-gray-400">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="p-4">
              <h4 className="text-lg font-bold text-[#111111]">{form.title || 'Judul Koleksi'}</h4>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{form.description || 'Deskripsi akan muncul di sini...'}</p>
              {form.project_date && (
                <p className="text-xs text-gray-400 mt-2">{new Date(form.project_date).toLocaleDateString('id-ID')}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}