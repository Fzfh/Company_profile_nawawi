'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string | null;
}

interface ActivityLog {
  id: string;
  action: 'create' | 'update' | 'delete';
  serviceTitle: string;
  timestamp: string;
  user: string;
}

export default function ServicesList() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchServices();
    loadActivityLogs();
  }, [router]);

  const fetchServices = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/services');
      const data = await res.json();
      setServices(data.data || []);
    } catch (err) {
      setError('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  // Load logs dari localStorage (tanpa dummy)
  const loadActivityLogs = () => {
    const stored = localStorage.getItem('service_activity_logs');
    if (stored) {
      setActivityLogs(JSON.parse(stored));
    } else {
      setActivityLogs([]);
    }
  };

  // Fungsi untuk menambah log (akan dipanggil dari halaman create/edit)
  // Sebenarnya fungsi ini bisa diletakkan di utils, tapi kita biarkan di sini sebagai referensi
  const addActivityLog = (action: 'create' | 'update' | 'delete', serviceTitle: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      serviceTitle,
      timestamp: new Date().toISOString(),
      user: 'Admin',
    };
    const current = JSON.parse(localStorage.getItem('service_activity_logs') || '[]');
    const updated = [newLog, ...current].slice(0, 20);
    localStorage.setItem('service_activity_logs', JSON.stringify(updated));
    setActivityLogs(updated); // update state
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Yakin hapus layanan "${title}"?`)) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8000/api/admin/services/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addActivityLog('delete', title);
        fetchServices();
      } else {
        alert('Gagal hapus');
      }
    } catch (err) {
      alert('Error');
    }
  };

  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#111111]">Layanan</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua layanan premium</p>
        </div>
        <Link
          href="/admin/services/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white rounded-xl hover:bg-[#2a2a2a] transition shadow-sm text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Layanan
        </Link>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" placeholder="Cari layanan..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent text-gray-900" />
        </div>
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

      {filteredServices.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#D6C7B0]/20 p-12 text-center">
          <p className="text-gray-500">Belum ada layanan. Klik tombol "Tambah Layanan" untuk memulai.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredServices.map((service) => (
            <div key={service.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#D6C7B0]/30">
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-[#F9F9F9] rounded-xl flex items-center justify-center text-2xl">{service.icon || '✨'}</div>
                  <div className="flex gap-2">
                    <Link href={`/admin/services/edit/${service.id}`} className="p-1.5 text-gray-500 hover:text-[#111111] transition" title="Edit">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </Link>
                    <button onClick={() => handleDelete(service.id, service.title)} className="p-1.5 text-gray-500 hover:text-red-600 transition" title="Hapus">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-[#111111] mb-2">{service.title}</h2>
                <p className="text-gray-600 text-sm line-clamp-2">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity Log Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#D6C7B0]/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#D6C7B0]/20 flex justify-between items-center">
          <h2 className="font-bold text-[#111111] text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Riwayat Aktivitas
          </h2>
          <button onClick={loadActivityLogs} className="text-xs text-gray-400 hover:text-gray-600">Refresh</button>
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
                    {' "'}{log.serviceTitle}{'"'}
                  </p>
                  <p className="text-xs text-gray-400">{new Date(log.timestamp).toLocaleString('id-ID')} oleh {log.user}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}