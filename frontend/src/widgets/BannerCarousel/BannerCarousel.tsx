'use client';

import { useRef, useState } from 'react';
import { BannerCard } from '@/entities/BannerCard';
import { banners } from '@/shared/mocks/banners';

export function BannerCarousel() {
const sliderRef = useRef<HTMLDivElement>(null);
const count = banners.length
const extendedBanners = [...banners, ...banners, ...banners];

const [activeIndex, setActiveIndex] = useState(count);
const isJumpingRef = useRef(false);

const scrollToBanner = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;

    const nextIndex = (index + banners.length) % banners.length;
    const targetCard = container.children[nextIndex] as HTMLElement | undefined;

    if (targetCard) {
    const scrollPosition =
        targetCard.offsetLeft - (container.clientWidth - targetCard.clientWidth) / 2;

    container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
    });
    setActiveIndex(nextIndex);
    }
};

return (
    <div className="relative w-full">

    <button
        type="button"
        onClick={() => scrollToBanner(activeIndex - 1)}
        aria-label="Предыдущий баннер"
        className="absolute inset-y-0 left-0 z-10 w-1/4 cursor-pointer bg-transparent focus:outline-none"
    />


    <div
        ref={sliderRef}
        className="rounded-xl py-0 px-0 flex w-full snap-x snap-mandatory flex-row gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
        {banners.map((e) => (
        <div key={e.id} className="shrink-0 snap-center">
            <BannerCard banner={e} />
        </div>
        ))}
    </div>

    <button
        type="button"
        onClick={() => scrollToBanner(activeIndex + 1)}
        aria-label="Следующий баннер"
        className="absolute inset-y-0 right-0 z-10 w-1/4 cursor-pointer bg-transparent focus:outline-none"
    />
    </div>
);
}
