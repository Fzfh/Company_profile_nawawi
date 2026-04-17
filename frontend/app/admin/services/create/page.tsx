'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState(true);
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fungsi untuk mengubah teks biasa menjadi HTML paragraf
  const textToHtml = (text: string) => {
    if (!text) return '';
    // Pisahkan baris, lalu bungkus setiap baris non-kosong dengan <p>
    const paragraphs = text.split(/\n+/);
    return paragraphs.map(p => `<p>${p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`).join('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', title);
    // Simpan teks asli (plain) ke database
    formData.append('content', content);
    formData.append('status', status ? '1' : '0');
    if (image) formData.append('featured_image', image);

    try {
      const res = await fetch('http://localhost:8000/api/admin/pages', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        router.push('/admin/pages');
      } else {
        const data = await res.json();
        throw new Error(data.message || 'Gagal menyimpan');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800">Tambah Halaman Baru</h1>
          <p className="text-sm text-gray-500 mt-1">Konten akan ditampilkan sebagai paragraf rapi tanpa perlu HTML</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Halaman *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: Tentang Kami"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Konten (teks biasa) *</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={10}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Tulis konten di sini.&#10;Baris baru akan otomatis menjadi paragraf baru.&#10;&#10;Contoh:&#10;Ini paragraf pertama.&#10;Ini paragraf kedua."
            />
            <p className="text-xs text-gray-400 mt-1">Gunakan baris kosong untuk memisahkan paragraf. HTML tidak diperlukan.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Gambar Utama (opsional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
            <select
              value={status ? '1' : '0'}
              onChange={(e) => setStatus(e.target.value === '1')}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="1">Aktif (ditampilkan)</option>
              <option value="0">Nonaktif (disembunyikan)</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Menyimpan...' : 'Simpan Halaman'}
            </button>
          </div>
        </form>
      </div>

      {/* Live Preview */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">Live Preview</h3>
        </div>
        <div className="p-6 prose max-w-none">
          <h2 className="text-2xl font-bold mb-4">{title || 'Judul Halaman'}</h2>
          <div dangerouslySetInnerHTML={{ __html: textToHtml(content) }} />
        </div>
      </div>
    </div>
  );
}