import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

type AuthShellProps = {
  backHref: string;
  backLabel: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
};

export default function AuthShell({ backHref, backLabel, footer, children }: AuthShellProps) {
  return (
    <main className='flex min-h-screen flex-col bg-base-200 px-4 py-4'>
      <header className='mx-auto flex w-full max-w-md items-center justify-between'>
        <Link href={backHref} className='flex items-center gap-2 text-sm'>
          <ArrowLeft size={16} />
          {backLabel}
        </Link>
        <div className='flex items-center gap-2 font-semibold'>
          <Image src='/brand-logo.svg' alt='' width={24} height={24} />
          {siteConfig.name}
        </div>
      </header>

      <section className='mx-auto mt-6 w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm'>
        {children}
      </section>

      {footer && (
        <footer className='mx-auto mt-auto pt-8 text-center text-sm'>{footer}</footer>
      )}
    </main>
  );
}