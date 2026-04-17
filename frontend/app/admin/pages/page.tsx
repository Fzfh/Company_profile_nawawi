'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PageItem {
  id: number;
  title: string;
  slug: string;
  status: number; // 1 aktif, 0 nonaktif
  content: string;
  featured_image?: string;
}

interface ActivityLog {
  id: string;
  action: 'create' | 'update' | 'delete';
  pageTitle: string;
  timestamp: string;
  user: string;
}

export default function PagesList() {
  const router = useRouter();
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    try {
      const res = await fetch('http://localhost:8000/api/pages');
      const data = await res.json();
      setPages(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadActivityLogs = () => {
    const stored = localStorage.getItem('pages_activity_logs');
    if (stored) {
      setActivityLogs(JSON.parse(stored));
    } else {
      setActivityLogs([]);
    }
  };

  const addActivityLog = (action: 'create' | 'update' | 'delete', pageTitle: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      pageTitle,
      timestamp: new Date().toISOString(),
      user: 'Admin',
    };
    const current = JSON.parse(localStorage.getItem('pages_activity_logs') || '[]');
    const updated = [newLog, ...current].slice(0, 20);
    localStorage.setItem('pages_activity_logs', JSON.stringify(updated));
    setActivityLogs(updated);
  };

  useEffect(() => {
    fetchData();
    loadActivityLogs();
  }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Yakin hapus halaman "${title}"?`)) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:8000/api/admin/pages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addActivityLog('delete', title);
        fetchData();
      } else {
        alert('Gagal menghapus');
      }
    } catch (err) {
      alert('Terjadi kesalahan');
    }
  };

  const filteredPages = pages.filter(page =>
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'create':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>;
      case 'update':
        return <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;
      case 'delete':
        return <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
      default:
        return <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#111111]">Halaman</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua halaman statis website</p>
        </div>
        <Link
          href="/admin/pages/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white rounded-xl hover:bg-[#2a2a2a] transition shadow-sm text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Halaman
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
              type="text"
              placeholder="Cari halaman..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent text-gray-900"
              style={{ color: '#111111' }}
            />
        </div>
      </div>

      {/* Tabel Halaman */}
      {filteredPages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#D6C7B0]/20 p-12 text-center">
          <p className="text-gray-500">Belum ada halaman. Klik tombol "Tambah Halaman" untuk memulai.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F9F9F9] border-b border-[#D6C7B0]/20">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Judul</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPages.map((page) => (
                  <tr key={page.id} className="hover:bg-[#F9F9F9] transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{page.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#111111]">{page.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{page.slug}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${page.status ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {page.status ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-3">
                      <Link href={`/admin/pages/edit/${page.id}`} className="text-[#111111] hover:text-[#D6C7B0] transition">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(page.id, page.title)} className="text-red-500 hover:text-red-700 transition">
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Activity Log Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#D6C7B0]/20 flex justify-between items-center">
          <h2 className="font-bold text-[#111111] text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Riwayat Aktivitas
          </h2>
          <button onClick={loadActivityLogs} className="text-xs text-gray-400 hover:text-gray-600">
            Refresh
          </button>
        </div>
        <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
          {activityLogs.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-sm">Belum ada aktivitas</div>
          ) : (
            activityLogs.map((log) => (
              <div key={log.id} className="px-6 py-3 hover:bg-[#F9F9F9] transition flex items-center gap-3">
                <div className="flex-shrink-0">{getActionIcon(log.action)}</div>
                <div className="flex-1">
                  <p className="text-sm text-[#111111]">
                    <span className="font-medium">
                      {log.action === 'create' && 'Menambahkan'}
                      {log.action === 'update' && 'Mengupdate'}
                      {log.action === 'delete' && 'Menghapus'}
                    </span>
                    {' "'}{log.pageTitle}{'"'}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(log.timestamp).toLocaleString('id-ID')} oleh {log.user}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}