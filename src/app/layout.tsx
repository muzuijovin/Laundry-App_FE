import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, Geist } from 'next/font/google';
import { siteConfig } from '@/config/site.config';
import './globals.css';
import { cn } from '@/lib/utils';
import QueryProvider from '@/providers/queryProviders';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

// body & label
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

// headline
const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="id"
      className={cn(
        'h-full',
        'antialiased',
        inter.variable,
        jakarta.variable,
        'font-sans',
        geist.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
