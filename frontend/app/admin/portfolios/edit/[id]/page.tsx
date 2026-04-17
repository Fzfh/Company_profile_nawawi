'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function EditPortfolio() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    description: '',
    full_description: '',
    project_date: '',
    image: null as File | null,
  });
  const [oldImage, setOldImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/portfolios/${id}`);
        const data = await res.json();
        const item = data.data;
        setForm({
          title: item.title || '',
          description: item.description || '',
          full_description: item.full_description || '',
          project_date: item.project_date || '',
          image: null,
        });
        setOldImage(item.image || '');
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setForm({ ...form, image: null });
      setImagePreview('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('full_description', form.full_description);
    formData.append('project_date', form.project_date);
    if (form.image) formData.append('image', form.image);
    formData.append('_method', 'PUT');

    try {
      const res = await fetch(`http://localhost:8000/api/admin/portfolios/${id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        router.push('/admin/portfolios');
      } else {
        const error = await res.json();
        alert(error.message || 'Gagal update');
      }
    } catch (error) {
      alert('Terjadi kesalahan');
    } finally {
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
    <div className="max-w-3xl mx-auto py-6 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D6C7B0]/20">
          <h1 className="text-2xl font-bold text-[#111111]">Edit Koleksi</h1>
          <p className="text-sm text-gray-500 mt-1">Perbarui informasi koleksi outfit</p>
        </div>

        {/* Gambar di atas form */}
        <div className="px-6 pt-6 pb-2 flex justify-center border-b border-[#D6C7B0]/10">
          {currentImageUrl ? (
            <div className="relative">
              <img
                src={currentImageUrl}
                alt="Preview"
                className="w-64 h-64 object-cover rounded-xl shadow-md border border-[#D6C7B0]/30"
              />
              {imagePreview && (
                <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full shadow">
                  Baru
                </div>
              )}
            </div>
          ) : (
            <div className="w-64 h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 border border-dashed border-gray-300">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 gap-5">
            {/* Judul */}
            <div>
              <label className="block text-sm font-semibold text-[#111111] mb-1">
                Judul Koleksi <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                placeholder="Contoh: Summer Vibes 2025"
              />
            </div>

            {/* Deskripsi Lengkap */}
            <div>
              <label className="block text-sm font-semibold text-[#111111] mb-1">
                Deskripsi Lengkap <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={5}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                value={form.full_description}
                onChange={(e) => setForm({ ...form, full_description: e.target.value })}
                required
                placeholder="Detail koleksi, bahan, inspirasi, dll."
              />
            </div>

            {/* Tanggal Proyek */}
            <div>
              <label className="block text-sm font-semibold text-[#111111] mb-1">
                Tanggal Rilis <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                value={form.project_date}
                onChange={(e) => setForm({ ...form, project_date: e.target.value })}
                required
              />
            </div>

            {/* Upload Gambar Baru */}
            <div>
              <label className="block text-sm font-semibold text-[#111111] mb-1">
                Ganti Gambar
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#111111] file:text-white hover:file:bg-[#2a2a2a] transition"
                onChange={handleImageChange}
              />
              <p className="text-xs text-gray-400 mt-1">Kosongkan jika tidak ingin mengganti gambar</p>
            </div>
          </div>

          {/* Tombol Aksi */}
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
              className="px-5 py-2.5 rounded-xl bg-[#111111] text-white font-medium hover:bg-[#2a2a2a] transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}