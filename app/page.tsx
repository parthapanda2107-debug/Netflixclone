'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Flower2,
  Lock,
  Unlock,
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  ChevronDown,
  Film,
  Flame,
  Search,
  User as UserIcon,
} from 'lucide-react';
import Hero from '@/components/Hero';
import MovieRow from '@/components/MovieRow';
import MovieGrid from '@/components/MovieGrid';
import GenreCard from '@/components/GenreCard';
import Footer from '@/components/Footer';
import { MOCK_MOVIES, MOCK_SERIES, GENRES } from '@/lib/mockData';
import { Movie, Series } from '@/types/movie';

export default function AurevonToMovieDhamakaPage() {
  // Navigation & Animation states for Aurevon
  const [navMounted, setNavMounted] = useState(false);
  const [heroMounted, setHeroMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Door Opening & MovieDhamaka Portal States
  const [doorOpened, setDoorOpened] = useState(false);
  const [doorOpening, setDoorOpening] = useState(false);

  // Background Music State for YouTube Track (QfMuJTAasO8)
  const [musicActive, setMusicActive] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const audioIframeRef = useRef<HTMLIFrameElement>(null);
  const movieDhamakaRef = useRef<HTMLDivElement>(null);

  // Media data for MovieDhamaka
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [popularMovies, setPopularMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [popularSeries, setPopularSeries] = useState<Series[]>(MOCK_SERIES);
  const [latestMovies, setLatestMovies] = useState<Movie[]>(MOCK_MOVIES);

  // 1. Initial Entrances with Exact Delays
  useEffect(() => {
    const navTimer = setTimeout(() => setNavMounted(true), 100);
    const heroTimer = setTimeout(() => setHeroMounted(true), 300);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(navTimer);
      clearTimeout(heroTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Fetch live TMDB movies in the background
  useEffect(() => {
    async function fetchCatalog() {
      try {
        const [trendingRes, popularRes, seriesRes, latestRes] = await Promise.all([
          fetch('/api/movies?category=trending').then((r) => r.json()),
          fetch('/api/movies?category=popular').then((r) => r.json()),
          fetch('/api/movies?category=series').then((r) => r.json()),
          fetch('/api/movies?category=latest').then((r) => r.json()),
        ]);

        if (trendingRes.results?.length) setTrendingMovies(trendingRes.results);
        if (popularRes.results?.length) setPopularMovies(popularRes.results);
        if (seriesRes.results?.length) setPopularSeries(seriesRes.results);
        if (latestRes.results?.length) setLatestMovies(latestRes.results);
      } catch (err) {
        console.warn('Using fallback catalog data:', err);
      }
    }
    fetchCatalog();
  }, []);

  // 2. Lock Body Scroll when Menu Overlay is Open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [menuOpen]);

  // Handle Door Opening & Background Music Loop Start
  const handleOpenDoor = () => {
    setDoorOpening(true);
    setMusicActive(true);

    setTimeout(() => {
      setDoorOpened(true);
      setDoorOpening(false);
      setTimeout(() => {
        movieDhamakaRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }, 1400);
  };

  const toggleMusic = () => {
    setMusicActive(!musicActive);
  };

  const toggleMusicMute = () => {
    setIsMusicMuted(!isMusicMuted);
  };

  const menuLinks = [
    { name: 'Home', href: '#' },
    { name: 'Story', href: '#' },
    { name: 'Collection', href: '#moviedhamaka-portal', onClick: handleOpenDoor },
    { name: 'Explore MovieDhamaka', href: '#moviedhamaka-portal', onClick: handleOpenDoor },
    { name: 'Inquire', href: '#' },
  ];

  const featuredMovie = trendingMovies[0] || popularMovies[0] || MOCK_MOVIES[0];

  return (
    <div className="relative w-full min-h-screen selection:bg-primary selection:text-white">
      {/* =========================================================================
          BACKGROUND AMBIENT AUDIO PLAYER (YouTube Video ID: QfMuJTAasO8 in Loop)
      ========================================================================= */}
      {musicActive && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 bg-slate-900/90 backdrop-blur-xl border border-sky-400/40 p-2.5 px-4 rounded-full shadow-[0_0_30px_rgba(56,189,248,0.25)]">
            <div className="w-7 h-7 rounded-full bg-sky-400/20 flex items-center justify-center text-sky-300">
              <Music className="w-4 h-4 animate-bounce" />
            </div>

            {/* Equalizer bars animation */}
            <div className="flex items-end gap-0.5 h-4 px-1">
              <span className="w-1 bg-sky-400 rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
              <span className="w-1 bg-sky-400 rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-4" />
              <span className="w-1 bg-sky-400 rounded-full animate-[pulse_0.4s_ease-in-out_infinite] h-2" />
              <span className="w-1 bg-sky-400 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-3.5" />
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white tracking-wide">Winter Soundtrack Active</span>
              <span className="text-[9px] text-slate-400">Looping in background</span>
            </div>

            {/* Mute / Pause Controls */}
            <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-slate-700">
              <button
                onClick={toggleMusicMute}
                title={isMusicMuted ? 'Unmute Background Music' : 'Mute Background Music'}
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
              >
                {isMusicMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
              </button>
              <button
                onClick={toggleMusic}
                title="Stop Music"
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-semibold transition cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Hidden YouTube Audio Stream with loop & autoplay */}
          <div className="absolute opacity-0 pointer-events-none w-0 h-0 overflow-hidden">
            <iframe
              ref={audioIframeRef}
              src={`https://www.youtube-nocookie.com/embed/QfMuJTAasO8?autoplay=1&loop=1&playlist=QfMuJTAasO8&playsinline=1&enablejsapi=1${
                isMusicMuted ? '&mute=1' : '&mute=0'
              }`}
              title="Aurevon Soundtrack"
              allow="autoplay"
              className="w-1 h-1"
            />
          </div>
        </div>
      )}

      {/* =========================================================================
          1. AUREVON NAVBAR (fixed top-0 left-0 w-full z-50)
      ========================================================================= */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
          scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Left — Logo */}
          <Link
            href="/"
            className={`text-white text-xl md:text-2xl font-semibold tracking-tight z-50 transition-all duration-700 flex items-center gap-2 ${
              navMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: navMounted ? '0ms' : '0ms',
            }}
          >
            <span>Aurevon</span>
            {doorOpened && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-normal shadow-[0_0_12px_rgba(56,189,248,0.3)]">
                Winter Cinema VIP
              </span>
            )}
          </Link>

          {/* Center — Desktop Only (hidden md:flex) */}
          <div
            className={`hidden md:flex items-center gap-3 transition-all duration-700 ${
              navMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: navMounted ? '200ms' : '0ms',
            }}
          >
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="px-5 py-2 rounded-full border border-white/25 text-white/90 text-sm hover:bg-white/10 flex items-center gap-2 transition-colors cursor-pointer backdrop-blur-sm"
            >
              <span>{menuOpen ? 'Close' : 'Navigate'}</span>
            </button>

            {doorOpened && (
              <div className="flex items-center gap-2 pl-4 border-l border-white/15 text-xs text-slate-300">
                <Link href="/movies" className="hover:text-white transition">Movies</Link>
                <span>•</span>
                <Link href="/series" className="hover:text-white transition">Series</Link>
                <span>•</span>
                <Link href="/trending" className="hover:text-white transition">Trending</Link>
                <span>•</span>
                <Link href="/search" className="hover:text-white transition">Search</Link>
              </div>
            )}
          </div>

          {/* Right — Desktop Only (hidden md:flex) Flower2 icon / User */}
          <div
            className={`hidden md:flex items-center gap-4 transition-all duration-700 ${
              navMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: navMounted ? '400ms' : '0ms',
            }}
          >
            {doorOpened ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/search"
                  className="p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition"
                  title="Search movies"
                >
                  <Search className="w-4 h-4" />
                </Link>
                <Link
                  href="/profile"
                  className="p-2 rounded-full bg-primary/20 text-primary hover:bg-primary/30 border border-primary/40 transition"
                  title="Your Watchlist & Profile"
                >
                  <UserIcon className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <Flower2 className="w-7 h-7 text-white/90" />
            )}
          </div>

          {/* Right — Mobile Only (md:hidden) Hamburger morph */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className={`md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-50 cursor-pointer transition-all duration-700 ${
              navMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: navMounted ? '200ms' : '0ms',
            }}
          >
            <span
              className={`w-6 h-[2px] bg-white transition-transform duration-500 ${
                menuOpen ? 'rotate-45 translate-y-[4px]' : ''
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-transform duration-500 ${
                menuOpen ? '-rotate-45 -translate-y-[4px]' : ''
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }}
            />
          </button>
        </div>
      </header>

      {/* =========================================================================
          2. FULL-SCREEN OVERLAY MENU (fixed inset-0 z-40 bg-slate-950/95)
      ========================================================================= */}
      <div
        className={`fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-2xl transition-all duration-700 flex flex-col items-center justify-center ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }}
      >
        <nav className="flex flex-col items-center justify-center gap-6 md:gap-8">
          {menuLinks.map((link, index) => {
            const delay = menuOpen ? 150 + index * 60 : 0;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) link.onClick();
                  setMenuOpen(false);
                }}
                className={`font-instrument text-white text-3xl md:text-5xl lg:text-6xl hover:opacity-60 transition-all duration-600 ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
                  transitionDelay: `${delay}ms`,
                }}
              >
                {link.name}
              </a>
            );
          })}
        </nav>
      </div>

      {/* =========================================================================
          3. HERO (Full Viewport: section relative w-full h-screen overflow-hidden)
      ========================================================================= */}
      <section className="relative w-full h-screen overflow-hidden flex items-end justify-center">
        {/* Background Video Wrapper */}
        <div
          className={`absolute inset-0 transition-all duration-[1400ms] ${
            heroMounted ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260819_212700_3bb9329b-5c50-4257-a09b-ca85cf3654a3.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Foreground (bottom-centered) */}
        <div className="relative z-10 text-center px-6 pb-16 md:pb-24 max-w-4xl mx-auto">
          {/* H1 (Instrument Serif) */}
          <h1
            className={`font-instrument text-white text-[2.5rem] leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl mb-5 md:mb-6 transition-all duration-900 drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] ${
              heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: heroMounted ? '400ms' : '0ms',
            }}
          >
            A carefully curated<br className="hidden sm:block" /> collection beyond compare
          </h1>

          {/* Subcopy */}
          <p
            className={`text-white/80 text-base md:text-lg mb-8 md:mb-10 max-w-md mx-auto transition-all duration-900 drop-shadow-md ${
              heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: heroMounted ? '600ms' : '0ms',
            }}
          >
            Reserve your place in our private gallery.
          </p>

          {/* CTA & Door Portal Action */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-900 ${
              heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: heroMounted ? '800ms' : '0ms',
            }}
          >
            <button
              onClick={handleOpenDoor}
              className="inline-block px-8 py-3.5 bg-white text-slate-950 text-sm md:text-base font-semibold rounded-full hover:bg-slate-100 transition-transform active:scale-95 cursor-pointer shadow-[0_0_35px_rgba(255,255,255,0.4)]"
            >
              {doorOpened ? 'Enter MovieDhamaka' : 'Join the waitlist & Open the Door'}
            </button>
          </div>
        </div>

        {/* Scroll indicator when opened */}
        {doorOpened && (
          <button
            onClick={() => movieDhamakaRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 hover:text-white flex flex-col items-center gap-1 text-xs animate-bounce z-20 cursor-pointer"
          >
            <span className="text-sky-300 font-bold drop-shadow">Explore MovieDhamaka Cinema</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        )}
      </section>

      {/* =========================================================================
          4. LUXURY 3D DOOR OPENING PORTAL OVERLAY (when triggered)
      ========================================================================= */}
      {doorOpening && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center perspective-1000 overflow-hidden">
          {/* Left Door */}
          <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/60 border-r border-sky-400/40 door-left door-open-left flex items-center justify-end pr-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full border border-sky-300/30 flex items-center justify-center text-sky-300">
              <Lock className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          {/* Right Door */}
          <div className="absolute top-0 bottom-0 right-0 w-1/2 bg-gradient-to-l from-slate-950 via-slate-900 to-indigo-950/60 border-l border-sky-400/40 door-right door-open-right flex items-center justify-start pl-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full border border-sky-300/30 flex items-center justify-center text-sky-300">
              <Unlock className="w-8 h-8 animate-spin" />
            </div>
          </div>

          {/* Center Light Burst */}
          <div className="relative z-10 text-center space-y-4 animate-in fade-in zoom-in duration-1000">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-sky-400 to-primary flex items-center justify-center text-white shadow-[0_0_80px_rgba(56,189,248,0.8)]">
              <Film className="w-12 h-12" />
            </div>
            <h2 className="font-instrument text-4xl md:text-6xl text-white tracking-wide">
              Unlocking MovieDhamaka...
            </h2>
            <p className="text-slate-300 text-sm">Welcome to the Winter Cinema & Streaming Universe</p>
          </div>
        </div>
      )}

      {/* =========================================================================
          5. THE FULL MOVIEDHAMAKA WEB APPLICATION (Revealed through the Door)
      ========================================================================= */}
      {doorOpened && (
        <div ref={movieDhamakaRef} id="moviedhamaka-portal" className="relative w-full border-t border-white/10">
          {/* Welcome Banner */}
          <div className="bg-slate-900/60 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-sky-400 animate-ping" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-200">
                Movie<span className="text-primary">Dhamaka</span> Winter Portal Unlocked
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Link href="/movies" className="hover:text-white transition">Browse All Movies</Link>
              <span>•</span>
              <Link href="/series" className="hover:text-white transition">TV Shows</Link>
              <span>•</span>
              <Link href="/search" className="hover:text-white transition">Search</Link>
            </div>
          </div>

          {/* 1. Full MovieDhamaka Hero Section */}
          <Hero movie={featuredMovie} />

          <div className="space-y-6 md:space-y-10 -mt-8 md:-mt-12 relative z-20">
            {/* 2. Trending Now Row */}
            <MovieRow
              title="Trending Now"
              subtitle="Top movies and viral hits people are watching today"
              movies={trendingMovies}
              viewAllHref="/trending"
            />

            {/* 3. Popular Movies Row */}
            <MovieRow
              title="Popular Blockbusters"
              subtitle="Highest-rated cinema loved worldwide"
              movies={popularMovies}
              viewAllHref="/movies"
            />

            {/* 4. Top Series & TV Shows Row */}
            <MovieRow
              title="Top Series & TV Shows"
              subtitle="Binge-worthy shows with multi-season storylines"
              movies={popularSeries}
              viewAllHref="/series"
            />

            {/* 5. Genres Spotlight Cards */}
            <section className="px-4 md:px-8 py-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
                    Browse by Genre
                  </h2>
                  <p className="text-xs md:text-sm text-slate-300 mt-0.5">Explore cinema across your favorite moods</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                {GENRES.slice(0, 12).map((genre) => (
                  <GenreCard key={genre.id} genre={genre} />
                ))}
              </div>
            </section>

            {/* 6. Latest Releases Grid */}
            <section className="px-4 md:px-8 py-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-primary rounded-full inline-block" />
                    Latest Releases
                  </h2>
                  <p className="text-xs md:text-sm text-slate-300 mt-0.5">Fresh releases available to stream right now</p>
                </div>
              </div>
              <MovieGrid movies={latestMovies.slice(0, 12)} />
            </section>
          </div>

          {/* Full MovieDhamaka Footer */}
          <Footer />
        </div>
      )}
    </div>
  );
}
