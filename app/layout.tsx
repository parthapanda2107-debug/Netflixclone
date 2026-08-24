import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/components/AuthContext';
import CherryBlossomEffect from '@/components/CherryBlossomEffect';

export const metadata: Metadata = {
  title: 'Aurevon — A Carefully Curated Collection Beyond Compare',
  description: 'Reserve your place in our private gallery. A luxury collection beyond compare.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="text-white antialiased overflow-x-hidden m-0 p-0 box-border relative min-h-screen selection:bg-primary selection:text-white bg-radial-snow">
        <AuthProvider>
          {/* Ambient Snowy Glow Layers */}
          <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,170,230,0.15),rgba(255,255,255,0))]" />
          <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(60,100,180,0.1),transparent_50%)]" />

          {/* Falling Snowflakes & Cherry Blossom Petals */}
          <CherryBlossomEffect particleCount={75} />
          
          <div className="relative z-10">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
