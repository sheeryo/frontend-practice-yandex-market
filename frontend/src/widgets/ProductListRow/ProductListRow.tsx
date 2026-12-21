'use client';

import { useRef } from 'react';
import { products } from '@/shared/mocks/products';
import { ProductCard } from '@/entities/ProductCard';

export function ProductListRow({ excludeId }: { excludeId?: number }) {
  const listRef = useRef<HTMLDivElement>(null);

  const visibleProducts = excludeId
    ? products.filter((item) => item.id !== excludeId)
    : products;

  const scroll = (direction: 'left' | 'right') => {
    if (!listRef.current) return;
    // Прокручиваем примерно на 2 карточки (225px + 16px gap)
    const offset = direction === 'left' ? -482 : 482;
    listRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className='relative group'>
      {/* Кнопка прокрутки влево */}
      <button
        type='button'
        onClick={() => scroll('left')}
        aria-label='Прокрутить влево'
        className='absolute left-2 top-[135px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-darkgray/90 text-white border border-gray/30 flex items-center justify-center shadow-lg hover:bg-lightgray transition cursor-pointer'
      >
        ‹
      </button>

      {/* Строчный контейнер со скроллом без полосы прокрутки */}
      <div
        ref={listRef}
        className='flex flex-row gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      >
        {visibleProducts.map((product) => (
          <div key={product.id} className='shrink-0 w-[225px]'>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Кнопка прокрутки вправо */}
      <button
        type='button'
        onClick={() => scroll('right')}
        aria-label='Прокрутить вправо'
        className='absolute right-2 top-[135px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-darkgray/90 text-white border border-gray/30 flex items-center justify-center shadow-lg hover:bg-lightgray transition cursor-pointer'
      >
        ›
      </button>
    </div>
  );
}
