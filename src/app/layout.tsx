import type { Metadata } from 'next';
import './globals.css';
import { TopProgressBar } from '@/components/common/TopProgressBar';

export const metadata: Metadata = {
  metadataBase: new URL('https://glamournails.com.au'),
  title: {
    template: '%s | Pearl Nails',
    default: 'Pearl Nails | Mall 88, St Leonards NSW 2065',
  },
  description:
    'Pearl Nails at Mall 88/88 Christie St, St Leonards NSW 2065 — bespoke nail artistry, Russian manicures, organic SNS dipping, and medical-grade spa care.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-white text-gray-900">
        <TopProgressBar />
        {children}
      </body>
    </html>
  );
}
