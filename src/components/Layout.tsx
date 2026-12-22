import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';

const NAV_LINKS = [
  { label: 'Interests', to: '/interests' },
  { label: 'Paths', to: '/paths' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Mentors', to: '/mentors' },
  { label: 'Community', to: '/community' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAdmin, openAuthModal } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EC] text-[#261E38]">
      <header className="sticky top-0 z-40 bg-[#FAF6EC]/95 backdrop-blur-md border-b border-[#E0D6BF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="text-lg font-extrabold tracking-tight text-[#3B2366] whitespace-nowrap shrink-0"
          >
            ARVORA
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5570]">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#3B2366] border-[#2563B8]'
                      : 'border-transparent hover:text-[#3B2366] hover:border-[#E0D6BF]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#3B2366] text-[#FAF6EC] text-xs font-semibold hover:bg-[#2563B8] transition-colors whitespace-nowrap shrink-0"
              >
                {isAdmin ? 'Admin' : 'Dashboard'}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal('signin')}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#3B2366] text-[#FAF6EC] text-xs font-semibold hover:bg-[#2563B8] transition-colors whitespace-nowrap shrink-0"
              >
                Join ARVORA
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-lg text-[#3B2366] hover:bg-[#F1EBD9] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#E0D6BF] bg-[#FAF6EC] px-5 py-5 space-y-4">
            <nav className="flex flex-col space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'Discover Your Path', to: '/discover' },
                ...NAV_LINKS,
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-2 rounded-lg text-sm font-medium text-[#261E38] hover:bg-[#F1EBD9] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-3 border-t border-[#E0D6BF] flex flex-col gap-2">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 text-center rounded-full bg-[#3B2366] text-white text-sm font-semibold"
                  >
                    Student Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="w-full py-2.5 text-center rounded-full border border-[#3B2366] text-[#3B2366] text-sm font-semibold"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('signin');
                  }}
                  className="w-full py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-semibold"
                >
                  Join ARVORA / Sign in
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#3B2366] text-[#FAF6EC] mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <p className="text-2xl font-extrabold tracking-tight">ARVORA</p>
            <p className="text-base text-[#EDE7F8]">For minds yet to awaken.</p>
            <p className="font-telugu text-lg text-[#6CE09C]">ప్రతి కలకు ఒక దారి.</p>
            <p className="text-sm leading-relaxed text-[#D5CAEC] max-w-sm pt-2">
              Every dream deserves a direction. Every mind deserves an opportunity. Youth development built for clarity, curiosity, and real growth.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <p className="font-semibold text-white">Explore</p>
            <ul className="space-y-2.5 text-[#D5CAEC]">
              <li><Link to="/discover" className="hover:text-[#6CE09C] transition-colors">Interest Discovery</Link></li>
              <li><Link to="/interests" className="hover:text-[#6CE09C] transition-colors">14 Categories</Link></li>
              <li><Link to="/paths" className="hover:text-[#6CE09C] transition-colors">Learning Paths</Link></li>
              <li><Link to="/opportunities" className="hover:text-[#6CE09C] transition-colors">Opportunities</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <p className="font-semibold text-white">Platform</p>
            <ul className="space-y-2.5 text-[#D5CAEC]">
              <li><Link to="/mentors" className="hover:text-[#6CE09C] transition-colors">Mentors</Link></li>
              <li><Link to="/community" className="hover:text-[#6CE09C] transition-colors">Community</Link></li>
              <li><Link to="/about" className="hover:text-[#6CE09C] transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#6CE09C] transition-colors">Contact</Link></li>
              {user && <li><Link to="/dashboard" className="hover:text-[#6CE09C] transition-colors">Dashboard</Link></li>}
              {isAdmin && <li><Link to="/admin" className="hover:text-[#6CE09C] transition-colors">Admin Portal</Link></li>}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="font-semibold text-white">Contact</p>
            <p className="text-[#D5CAEC]">hello@arvora-platform.example</p>
            <p className="text-xs leading-relaxed text-[#B5A6D4]">
              Placeholder contact details. Update organization email, office details, and social handles prior to public launch.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#D5CAEC]">
              <Link to="/privacy" className="hover:text-[#6CE09C] transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#6CE09C] transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#B5A6D4]">
            <span>© {new Date().getFullYear()} ARVORA Youth Development Initiative</span>
            <span>Privacy-first design · No advertising or data resale</span>
          </div>
        </div>
      </footer>

      <AuthModal />
    </div>
  );
};
