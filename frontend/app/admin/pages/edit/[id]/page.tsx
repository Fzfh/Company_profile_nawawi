'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    content: '',
    status: true,
  });
  const [image, setImage] = useState<File | null>(null);
  const [oldImage, setOldImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPage = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/admin/login');
        return;
      }
      try {
        const res = await fetch(`http://localhost:8000/api/pages/id/${id}`);
        if (!res.ok) throw new Error('Page not found');
        const data = await res.json();
        const page = data.data;
        setForm({
          title: page.title || '',
          content: page.content || '',
          status: page.status === 1 || page.status === true,
        });
        setOldImage(page.featured_image || '');
      } catch (error) {
        console.error(error);
        setError('Gagal memuat data halaman');
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [id, router]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setImagePreview('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('content', form.content);
    formData.append('status', form.status ? '1' : '0');
    if (image) formData.append('featured_image', image);
    formData.append('_method', 'PUT');

    try {
      const res = await fetch(`http://localhost:8000/api/admin/pages/${id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        // Activity log
        const newLog = {
          id: Date.now().toString(),
          action: 'update',
          pageTitle: form.title,
          timestamp: new Date().toISOString(),
          user: 'Admin',
        };
        const existing = JSON.parse(localStorage.getItem('pages_activity_logs') || '[]');
        const updated = [newLog, ...existing].slice(0, 20);
        localStorage.setItem('pages_activity_logs', JSON.stringify(updated));
        router.push('/admin/pages');
      } else {
        const data = await res.json();
        throw new Error(data.message || 'Gagal update halaman');
      }
    } catch (err: any) {
      setError(err.message);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D6C7B0]"></div>
      </div>
    );
  }

  const currentImageUrl = imagePreview || oldImage;

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#D6C7B0]/20">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-7 bg-[#D6C7B0] rounded-full"></div>
            <h1 className="text-2xl font-bold text-[#111111]">Edit Halaman</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 ml-3">Perbarui halaman statis website</p>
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

          {/* Gambar saat ini & preview */}
          {currentImageUrl && (
            <div>
              <label className="block text-sm font-semibold text-[#111111] mb-1">Gambar Saat Ini</label>
              <img src={currentImageUrl} alt="Preview" className="w-32 h-32 object-cover rounded-lg border border-[#D6C7B0]/30" />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Judul Halaman <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
              placeholder="Contoh: Tentang Kami"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">
              Konten (HTML / teks) <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
              rows={10}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 font-mono text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition resize-y"
              placeholder="Anda bisa menggunakan tag HTML seperti &lt;p&gt;, &lt;strong&gt;, &lt;ul&gt;, dll."
            />
            <p className="text-xs text-gray-400 mt-1">Anda bebas menggunakan tag HTML untuk formatting.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">Ganti Gambar Utama (opsional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#111111] file:text-white hover:file:bg-[#2a2a2a] transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#111111] mb-1">Status</label>
            <select
              value={form.status ? '1' : '0'}
              onChange={(e) => setForm({ ...form, status: e.target.value === '1' })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
            >
              <option value="1">Aktif (ditampilkan)</option>
              <option value="0">Nonaktif (disembunyikan)</option>
            </select>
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
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#111111] text-white font-medium hover:bg-[#2a2a2a] transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving ? (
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

      {/* Live Preview */}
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
          <h2 className="text-2xl font-bold mb-4 text-[#111111]">{form.title || 'Judul Halaman'}</h2>
          {currentImageUrl && !imagePreview && oldImage && (
            <div className="mb-4">
              <img src={oldImage} alt="Preview" className="max-w-full h-auto rounded-lg border border-[#D6C7B0]/20" />
            </div>
          )}
          {imagePreview && (
            <div className="mb-4">
              <img src={imagePreview} alt="Preview" className="max-w-full h-auto rounded-lg border border-[#D6C7B0]/20" />
            </div>
          )}
          <div 
  className="text-[#111111] space-y-2 ..."
  dangerouslySetInnerHTML={{ 
    __html: (form.content || '<p class="text-[#111111] italic">Konten akan muncul di sini...</p>')
      .replace(/\n/g, '<br/>')
  }} 
/>
        </div>
      </div>
    </div>
  );
}