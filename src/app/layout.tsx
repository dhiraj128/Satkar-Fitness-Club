import type { Metadata, Viewport } from 'next';
import './globals.css';
import StructuredData from '@/components/StructuredData';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#070707',
};

export const metadata: Metadata = {
  title: 'Satkar Fitness Club | Gym in Muzaffarpur',
  description: 'Satkar Fitness Club in Purani Bazar, Muzaffarpur offers CrossFit, weight training, personal training, aerobics, Zumba, yoga, kickboxing, cycling and more.',
  keywords: [
    'Gym in Muzaffarpur',
    'Gym in Purani Bazar',
    'Satkar Fitness Club Muzaffarpur',
    'CrossFit Muzaffarpur',
    'Zumba Muzaffarpur',
    'Personal Training Muzaffarpur',
    'Weight Training Muzaffarpur'
  ],
  authors: [{ name: 'Satkar Fitness Club' }],
  openGraph: {
    title: 'Satkar Fitness Club | Premium Gym in Muzaffarpur',
    description: '4.6★ rated fitness club in Purani Bazar, Muzaffarpur. Modern equipment, supportive trainers, and a clean environment.',
    url: 'https://satkarfitnessclub.com',
    siteName: 'Satkar Fitness Club',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Satkar Fitness Club | Gym in Muzaffarpur',
    description: '4.6★ rated fitness club in Purani Bazar, Muzaffarpur. Modern equipment & supportive trainers.',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth bg-bgDark">
      <head>
        <StructuredData />
      </head>
      <body className="bg-bgDark text-whiteClean antialiased font-body">
        {children}
      </body>
    </html>
  );
}
