# 🎬 MovieDhamaka — Modern Movie Discovery & Streaming Web Application

A modern, production-quality, cinematic movie discovery and streaming web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **MongoDB**, **Mongoose**, and **TMDB API**.

---

## ✨ Features

- **Cinematic Dark UI**: Dark design language with neon red accents, glassmorphic navigation, ambient backdrops, and card hover effects.
- **Dynamic Homepage**:
  - Full-screen featured **Hero Banner** with trailer link, rating, backdrop, and quick watchlist toggle.
  - **Trending Now** horizontal carousel with smooth controls.
  - **Popular Movies** & **Top Series** grids.
  - **Browse by Genre** spotlight cards.
  - **Latest Releases** movie section.
- **Movie & Series Details Pages (`/movies/[id]`, `/series/[id]`)**:
  - High-res backdrops, poster preview, release date, runtime, and director.
  - Full cast roster with profile photos and character names.
  - Official embedded YouTube trailer player.
  - Quick action buttons ("Watch Movie", "Add to Watchlist").
- **Custom Streaming Video Player (`/watch/[id]`)**:
  - Custom HTML5 player interface with custom scrubber, hover preview, buffer loading bar.
  - Play/Pause, 10-second rewind/forward, volume slider with mute toggle.
  - Fullscreen toggle, playback speed controls (0.5x, 1x, 1.25x, 1.5x, 2x).
  - Keyboard shortcuts (`Space` for play/pause, `F` for fullscreen, `M` for mute, `Arrow Left/Right` for seek).
  - Synchronous watch history progress saving.
- **Search & Discovery (`/search`)**:
  - Live debounced search suggestions.
  - Category filters (All, Movies, TV Series).
  - Results count, loading skeletons, and empty states.
- **Trending Hub (`/trending`)**:
  - Filters by time window (*Today* vs *This Week*) and media type (*All*, *Movies*, *Series*).
- **Genre-Specific Pages (`/genre/[genre]`)**:
  - Filtered collections by genre (Action, Sci-Fi, Drama, Horror, Adventure, Animation, Comedy, Thriller, Romance, etc.).
- **Authentication & User Management (`/login`, `/register`, `/profile`)**:
  - Secure bcrypt password hashing and JWT authentication with HTTP-only cookies.
  - User profile with interactive **Watchlist** and **Recently Watched History** management.
- **Resilient Fallback Catalog**:
  - Works out of the box with or without a TMDB API key and MongoDB connection.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT & `bcryptjs`
- **Icons**: `lucide-react`
- **Metadata**: TMDB API

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/moviedhamaka.git
cd moviedhamaka
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection String (Optional for local demo fallback)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/moviedhamaka?retryWrites=true&w=majority

# TMDB API Credentials (Optional - fallback catalog included)
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3
NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p

# JWT Secret for Session Authentication
JWT_SECRET=your_super_secret_jwt_key_moviedhamaka_2025

# Public Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css              # Global styles & custom scrollbars
│   ├── layout.tsx               # Root layout (AuthProvider, Navbar, Footer)
│   ├── page.tsx                 # Cinematic Homepage
│   ├── movies/
│   │   ├── page.tsx             # Movies browse page
│   │   └── [id]/page.tsx        # Movie details with cast & trailer
│   ├── series/
│   │   ├── page.tsx             # Series browse page
│   │   └── [id]/page.tsx        # Series details with seasons & cast
│   ├── search/
│   │   └── page.tsx             # Live search with category filters
│   ├── genre/
│   │   └── [genre]/page.tsx     # Genre-based movie catalog
│   ├── trending/
│   │   └── page.tsx             # Trending page (Today / This Week)
│   ├── watch/
│   │   └── [id]/page.tsx        # Immersive custom video player & info
│   ├── login/page.tsx           # User sign in
│   ├── register/page.tsx        # User sign up
│   ├── profile/page.tsx         # Profile with Watchlist & Watch History
│   └── api/
│       ├── auth/route.ts        # Login, register, session, logout
│       ├── movies/route.ts      # Filtered movies endpoint
│       ├── search/route.ts      # Multi-search endpoint
│       ├── watchlist/route.ts   # Watchlist CRUD
│       └── history/route.ts     # Watch history logging
├── components/
│   ├── Navbar.tsx               # Glassmorphic responsive navigation
│   ├── Footer.tsx               # Brand footer with links
│   ├── Hero.tsx                 # Dynamic hero banner
│   ├── MovieCard.tsx            # Hover-animated movie card
│   ├── MovieGrid.tsx            # Responsive movie grid
│   ├── MovieRow.tsx             # Horizontal carousel row
│   ├── SearchBar.tsx            # Search bar with debounced suggestions
│   ├── GenreCard.tsx            # Genre cards with gradients
│   ├── Rating.tsx               # Rating star & badge
│   ├── VideoPlayer.tsx          # Custom HTML5 streaming player
│   ├── Loading.tsx              # Skeletons & spinners
│   ├── ErrorMessage.tsx         # User-friendly error recovery
│   ├── WatchlistButton.tsx      # Interactive watchlist action
│   └── AuthContext.tsx          # Auth & watchlist React context
├── lib/
│   ├── mongodb.ts               # Mongoose connection pooling
│   ├── api.ts                   # Client-side API fetchers
│   ├── tmdb.ts                  # Server TMDB API client & normalizer
│   ├── utils.ts                 # Time, rating, and string utilities
│   ├── auth.ts                  # Password hashing & JWT helpers
│   └── mockData.ts              # Built-in fallback database
├── models/
│   ├── User.ts                  # User schema
│   ├── Movie.ts                 # Movie schema
│   ├── Series.ts                # Series schema
│   ├── Watchlist.ts             # Watchlist schema
│   └── History.ts               # History schema
└── types/
    ├── movie.ts                 # Movie, series, genre, cast interfaces
    └── user.ts                  # User, watchlist, history interfaces
```

---

## 🔒 Security & Performance

- Passwords salted and hashed with `bcryptjs`.
- JWT session tokens stored in `httpOnly` and `sameSite` secure cookies.
- TMDB API keys protected server-side in API routes and server components.
- Image optimization enabled with Next.js Image component and CDN domain allowlists.
- Fast compile and zero-error production build.
