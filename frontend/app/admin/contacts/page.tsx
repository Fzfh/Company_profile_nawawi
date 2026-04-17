'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Contact {
  id: number;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function ContactsList() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'read' | 'unread'>('all');

  const fetchContacts = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    try {
      const res = await fetch('http://localhost:8000/api/admin/contacts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      const contactsData = Array.isArray(data) ? data : data.data || [];
      setContacts(contactsData);
    } catch (error) {
      console.error('Gagal memuat pesan:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [router]);

  useEffect(() => {
    let filtered = [...contacts];
    
    // Filter berdasarkan status baca
    if (filterStatus === 'read') {
      filtered = filtered.filter(c => c.is_read);
    } else if (filterStatus === 'unread') {
      filtered = filtered.filter(c => !c.is_read);
    }
    
    // Filter berdasarkan pencarian
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredContacts(filtered);
  }, [contacts, searchTerm, filterStatus]);

  const toggleRead = async (id: number, currentStatus: boolean) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:8000/api/admin/contacts/${id}/read`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_read: !currentStatus }),
      });
      if (res.ok) {
        fetchContacts();
      } else {
        alert('Gagal mengubah status');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan');
    }
  };

  const getStatusBadge = (isRead: boolean) => {
    return isRead
      ? { text: 'Sudah dibaca', class: 'bg-green-100 text-green-700' }
      : { text: 'Belum dibaca', class: 'bg-amber-100 text-amber-700' };
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D6C7B0]"></div>
      </div>
    );
  }

  const unreadCount = contacts.filter(c => !c.is_read).length;

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#111111]">Pesan Kontak</h1>
            <p className="text-gray-500 text-sm mt-1">
              {unreadCount > 0 ? `${unreadCount} pesan belum dibaca` : 'Semua pesan sudah dibaca'}
            </p>
          </div>
          <button
            onClick={fetchContacts}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-[#F9F9F9] text-[#111111] rounded-xl border border-[#D6C7B0]/30 hover:bg-[#F0EDE3] transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari berdasarkan nama, email, atau pesan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent text-gray-900"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterStatus === 'all'
                ? 'bg-[#111111] text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilterStatus('unread')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterStatus === 'unread'
                ? 'bg-[#111111] text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Belum Dibaca
          </button>
          <button
            onClick={() => setFilterStatus('read')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              filterStatus === 'read'
                ? 'bg-[#111111] text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Sudah Dibaca
          </button>
        </div>
      </div>

      {/* Daftar Pesan */}
      {filteredContacts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#D6C7B0]/20 p-12 text-center">
          <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-gray-500">Tidak ada pesan yang ditemukan.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContacts.map((msg) => {
            const status = getStatusBadge(msg.is_read);
            return (
              <div
                key={msg.id}
                className={`bg-white rounded-2xl shadow-sm border transition-all duration-200 hover:shadow-md ${
                  !msg.is_read ? 'border-l-4 border-l-[#D6C7B0]' : 'border-gray-100'
                }`}
              >
                <div className="p-5">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <strong className="text-lg font-bold text-[#111111]">{msg.name}</strong>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${status.class}`}>
                          {status.text}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {msg.email}
                      </p>
                    </div>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {new Date(msg.created_at).toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div className="mt-3 p-4 bg-[#F9F9F9] rounded-xl border border-gray-100">
                    <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">
                      {msg.message}
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => toggleRead(msg.id, msg.is_read)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
                        msg.is_read
                          ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          : 'bg-[#D6C7B0] text-[#111111] hover:bg-[#C4B59F]'
                      }`}
                    >
                      {msg.is_read ? (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Tandai belum dibaca
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Tandai sudah dibaca
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}