'use client';

import React from 'react';
import Link from 'next/link';
import { Film, Github, Twitter, Youtube, Instagram, Heart } from 'lucide-react';
import { GENRES } from '@/lib/mockData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070709] border-t border-border/60 text-zinc-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-rose-700 flex items-center justify-center text-white shadow-glow-subtle">
                <Film className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xl font-black tracking-tight text-white font-heading">
                Movie<span className="text-primary">Dhamaka</span>
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Discover, track, and stream the world&apos;s greatest movies and series. Your ultimate cinematic universe with real-time ratings, trailers, and discovery.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-hover border border-border flex items-center justify-center text-zinc-400 hover:text-white transition"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-hover border border-border flex items-center justify-center text-zinc-400 hover:text-white transition"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-hover border border-border flex items-center justify-center text-zinc-400 hover:text-white transition"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-surface hover:bg-surface-hover border border-border flex items-center justify-center text-zinc-400 hover:text-white transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link href="/movies" className="hover:text-white transition">Movies</Link>
              </li>
              <li>
                <Link href="/series" className="hover:text-white transition">TV Series</Link>
              </li>
              <li>
                <Link href="/trending" className="hover:text-white transition">Trending</Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white transition">Search</Link>
              </li>
            </ul>
          </div>

          {/* Popular Genres Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Top Genres</h4>
            <ul className="space-y-2">
              {GENRES.slice(0, 5).map((genre) => (
                <li key={genre.id}>
                  <Link href={`/genre/${genre.id}`} className="hover:text-white transition">
                    {genre.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Legal & Info</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white transition">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">Contact</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} MovieDhamaka. All rights reserved. Powered by TMDB API.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> for movie enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}
