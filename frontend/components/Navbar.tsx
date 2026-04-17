'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const checkToken = () => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    checkToken();
    window.addEventListener('storage', checkToken);
    return () => window.removeEventListener('storage', checkToken);
  }, [pathname]);

  const handleLogout = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch('http://localhost:8000/api/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    localStorage.removeItem('token');
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    setIsLoggedIn(false);
    router.push('/');
  };

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/contact', label: 'Contact' },
  ];

  if (isLoggedIn) {
    navItems.push({ href: '/admin/dashboard', label: 'Dashboard' });
  }

  // Menentukan apakah link aktif
  const isActive = (href: string) => pathname === href;

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-[#D6C7B0]/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo dengan gaya baru */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-2 h-8 bg-[#D6C7B0] rounded-full group-hover:scale-110 transition-transform"></div>
            <span className="text-2xl font-black tracking-tight text-[#111111]">
              KALCER
            </span>
          </Link>

          {/* Desktop Menu - Tengah */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-base font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-[#111111] after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-0.5 after:bg-[#D6C7B0] after:rounded-full'
                    : 'text-gray-500 hover:text-[#111111]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side - Auth & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop Auth Button */}
            <div className="hidden md:block">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-full bg-[#111111] text-white text-sm font-semibold hover:bg-[#2a2a2a] transition-all hover:shadow-md"
                >
                  Logout
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  className="px-5 py-2 rounded-full border border-[#111111] text-[#111111] text-sm font-semibold hover:bg-[#111111] hover:text-white transition-all"
                >
                  Login Admin
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#111111] hover:bg-[#F9F9F9] focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#D6C7B0]/20 bg-white">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg text-base font-medium transition ${
                    isActive(item.href)
                      ? 'bg-[#F9F9F9] text-[#111111] font-semibold'
                      : 'text-gray-600 hover:bg-[#F9F9F9] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {/* Mobile auth buttons */}
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="mx-4 mt-2 px-4 py-2 rounded-full bg-[#111111] text-white text-center font-semibold"
                >
                  Logout
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mx-4 mt-2 px-4 py-2 rounded-full border border-[#111111] text-[#111111] text-center font-semibold hover:bg-[#111111] hover:text-white transition"
                >
                  Login Admin
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}