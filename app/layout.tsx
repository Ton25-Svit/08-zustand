import type { Metadata } from 'next';
import './globals.css';
import { TanStackProvider } from '@/components/TanStackProvider/TanStackProvider';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Roboto } from 'next/font/google';

export const metadata: Metadata = {
  title: 'NoteHub',
  description:
    'Welcome to NoteHub, a simple and effective application designed to manage personal notes',
  openGraph: {
    title: 'NoteHub',
    description:
      'Welcome to NoteHub, a simple and effective application designed to manage personal notes',
    url: 'https://08-zustand-kappa-orpin.vercel.app/',
    images: {
      url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      width: 1200,
      height: 630,
      alt: 'NoteHub logo',
    },
    type: 'article',
  },
};

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.variable}>
        <TanStackProvider>
          <Header />
          {children}
          {modal}
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
}
