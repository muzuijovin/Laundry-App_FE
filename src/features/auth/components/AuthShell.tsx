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
    <main className='grid min-h-screen grid-cols-2 bg-base-200 max-lg:grid-cols-1'>
      <aside className='flex flex-col justify-between bg-primary p-12 text-primary-content max-lg:hidden'>
        <div className='flex items-center gap-2 font-heading text-xl font-bold'>
          <Image src='/brand-logo.svg' alt='' width={32} height={32} />
          {siteConfig.name}
        </div>
        <div className='max-w-md space-y-4'>
          <h2 className='font-heading text-4xl font-bold leading-tight'>
            {siteConfig.tagline} tanpa repot
          </h2>
          <p className='text-primary-content/80'>{siteConfig.description}</p>
        </div>
        <p className='text-sm text-primary-content/70'>{siteConfig.name}</p>
      </aside>

      <div className='flex flex-col px-12 py-8 max-lg:px-8 max-md:px-4 max-md:py-4'>
        <header className='mx-auto flex w-full max-w-md items-center justify-between'>
          <Link href={backHref} className='flex items-center gap-2 text-sm'>
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
          <div className='hidden items-center gap-2 font-semibold max-lg:flex'>
            <Image src='/brand-logo.svg' alt='' width={24} height={24} />
            {siteConfig.name}
          </div>
        </header>

        <section className='mx-auto my-auto w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 shadow-sm max-md:mb-0 max-md:mt-6 max-md:p-6'>
          {children}
        </section>

        {footer && (
          <footer className='mx-auto pt-8 text-center text-sm max-md:mt-auto'>
            {footer}
          </footer>
        )}
      </div>
    </main>
  );
}