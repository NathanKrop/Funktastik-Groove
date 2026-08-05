import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Funktastic Groove — Lava Lamps for Colourful Spaces',
  description:
    'Premium lava lamps built for people who refuse to live in boring spaces. Life is too short to live in boring spaces. Delivered across Kenya.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
