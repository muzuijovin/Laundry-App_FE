'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: '/hero-laundry-1.jpg',
    badge: 'Promo Pelanggan Baru',
    title: 'Bersih, Segar, Jemput di Pintu',
    description:
      'Pesan pickup laundry dari rumah tanpa antre. Diproses higienis oleh outlet terdekat dengan pelacakan status real-time.',
  },
  {
    image: '/hero-laundry-2.jpg',
    badge: 'Antar Jemput',
    title: 'Cucian Beres, Kamu Santai',
    description:
      'Driver menjemput dan mengantar cucianmu. Bayar online dan lacak setiap prosesnya dari aplikasi.',
  },
];

type HeroCarouselProps = {
  isLoggedIn: boolean;
};

export default function HeroCarousel({ isLoggedIn }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className='overflow-hidden rounded-2xl border border-line bg-base-100 shadow-sm'>
      <div className='relative h-56'>
        <Image
          src={slide.image}
          alt=''
          fill
          priority
          sizes='(max-width: 448px) 100vw, 448px'
          className='object-cover'
        />
        <div className='absolute inset-0 bg-linear-to-t from-black/60 to-transparent' />
        <div className='absolute inset-x-4 bottom-4 space-y-2'>
          <span className='badge badge-secondary badge-sm font-semibold'>
            {slide.badge}
          </span>
          <h1 className='font-heading text-3xl font-bold leading-tight text-white'>
            {slide.title}
          </h1>
        </div>
      </div>

      <div className='space-y-4 p-4'>
        <p className='text-sm text-ink-muted'>{slide.description}</p>

        <div className='grid grid-cols-2 gap-3'>
          <Link
            href={isLoggedIn ? '/pickup' : '/login'}
            className='btn btn-primary'
          >
            Pesan Pickup
          </Link>
          {isLoggedIn ? (
            <Link href='/orders' className='btn btn-outline btn-primary'>
              Lacak Pesanan
            </Link>
          ) : (
            <Link href='/register' className='btn btn-outline btn-primary'>
              Daftar Gratis
            </Link>
          )}
        </div>

        <div className='flex items-center justify-between'>
          <div className='flex gap-1.5'>
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type='button'
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-primary' : 'w-2 bg-base-300'
                }`}
              />
            ))}
          </div>
          <div className='flex gap-2'>
            <button
              type='button'
              onClick={prev}
              aria-label='Slide sebelumnya'
              className='btn btn-circle btn-outline btn-sm border-line'
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type='button'
              onClick={next}
              aria-label='Slide berikutnya'
              className='btn btn-circle btn-outline btn-sm border-line'
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}