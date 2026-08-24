'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Film,
  Search,
  User as UserIcon,
  Menu,
  X,
  Compass,
  Tv,
  Flame,
  Bookmark,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import SearchBar from './SearchBar';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Movies', href: '/movies' },
    { name: 'Series', href: '/series' },
    { name: 'Trending', href: '/trending' },
    { name: 'Search', href: '/search' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border/60 py-3 shadow-lg'
            : 'bg-gradient-to-b from-background/90 via-background/40 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-red-600 to-rose-700 flex items-center justify-center text-white shadow-glow-subtle group-hover:scale-105 transition-transform">
              <Film className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tight text-white font-heading">
              Movie<span className="text-primary">Dhamaka</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white bg-surface-hover/80 font-bold'
                      : 'text-zinc-300 hover:text-white hover:bg-surface/50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Auth */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Quick Search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-surface/60 transition"
              aria-label="Toggle Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Auth / Profile */}
            {user ? (
              <div className="relative group">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 p-1.5 pl-2 pr-3 rounded-full bg-surface border border-border/80 hover:border-primary/50 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-orange-500 flex items-center justify-center text-white font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-zinc-200 hidden lg:inline max-w-[90px] truncate">
                    {user.name}
                  </span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center px-3.5 py-1.5 text-xs font-bold text-white bg-primary hover:bg-primary-hover rounded-lg transition shadow-glow-subtle"
                >
                  Join Free
                </Link>
              </div>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-surface transition"
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Drawer for Desktop/Mobile */}
        {searchOpen && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 pt-3 pb-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <SearchBar autoFocus onSearchSubmit={() => setSearchOpen(false)} />
          </div>
        )}
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden pt-20 px-6 pb-8 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
          <div className="space-y-6">
            <div className="py-2">
              <SearchBar autoFocus={false} onSearchSubmit={() => setMobileMenuOpen(false)} />
            </div>

            <nav className="flex flex-col space-y-1">
              <Link
                href="/"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname === '/' ? 'bg-primary text-white' : 'text-zinc-300 hover:bg-surface'
                }`}
              >
                <Film className="w-5 h-5" />
                Home
              </Link>
              <Link
                href="/movies"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname.startsWith('/movies') ? 'bg-primary text-white' : 'text-zinc-300 hover:bg-surface'
                }`}
              >
                <Film className="w-5 h-5" />
                Movies
              </Link>
              <Link
                href="/series"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname.startsWith('/series') ? 'bg-primary text-white' : 'text-zinc-300 hover:bg-surface'
                }`}
              >
                <Tv className="w-5 h-5" />
                Series
              </Link>
              <Link
                href="/trending"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname.startsWith('/trending') ? 'bg-primary text-white' : 'text-zinc-300 hover:bg-surface'
                }`}
              >
                <Flame className="w-5 h-5" />
                Trending
              </Link>
              <Link
                href="/search"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname === '/search' ? 'bg-primary text-white' : 'text-zinc-300 hover:bg-surface'
                }`}
              >
                <Search className="w-5 h-5" />
                Search & Explore
              </Link>
            </nav>
          </div>

          {/* User Auth Section at Bottom */}
          <div className="pt-6 border-t border-border/80">
            {user ? (
              <div className="space-y-3">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-border text-white"
                >
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-zinc-400">{user.email}</p>
                  </div>
                </Link>
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-rose-400 text-sm font-semibold border border-zinc-800 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  className="flex items-center justify-center py-3 rounded-xl bg-surface border border-border text-zinc-200 text-sm font-semibold hover:bg-surface-hover transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex items-center justify-center py-3 rounded-xl bg-primary text-white text-sm font-bold shadow-glow-subtle hover:bg-primary-hover transition"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
