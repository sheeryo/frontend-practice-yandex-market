import Link from 'next/link';
import Image from 'next/image';
import ProfilePic from '@/assets/profilepic.jpg';

export function HeaderMenu(){
    return(
        <ul className="flex flex-row items-center gap-6 pl-4">
            <li>
                <Link href='/my/orders' className='flex flex-col items-center text-xs font-bold text-gray'>
                    <svg className='w-6 h-6 icon' fill="currentColor">
                        <path d="M17.999 18.536 21 16.804V7.196L12 2 9.481 3.454l8.518 4.892z"></path>
                        <path d="M11.82 21.896 3 16.804V7.196L7.478 4.61 16 9.504v9.992z"></path>
                    </svg>
                    <span>Заказы</span>
                </Link>
            </li>
            <li>
                <Link href='/my/wishlist' className='flex flex-col items-center text-xs font-bold  text-gray'>
                    <svg className='w-6 h-6 icon' fill="currentColor">
                        <path d="M2.933 5.215C5.236 2.991 8.805 3.718 12 6.5c3.195-2.782 6.764-3.504 9.067-1.28 2.582 2.494 1.517 7.315-1.936 10.89-2.2 2.278-4.838 4.12-7.131 4.89-2.293-.77-4.931-2.612-7.131-4.89C1.416 12.535.35 7.709 2.933 5.215"></path>
                    </svg>
                    <span>Избранное</span>
                </Link>
            </li>
            <li>
                <Link href='/my/cart' className='flex flex-col items-center text-xs font-bold  text-gray'>
                    <svg className='w-6 h-6 icon' fill="currentColor">
                       <path d="m5.411 3.933 1.76 8.277a1 1 0 0 0 1.957-.416L7.47 4h6.455l1.063 5h2.045l-1.219-5.733c-.096-.452-.144-.677-.264-.846a1 1 0 0 0-.418-.339C14.943 2 14.713 2 14.25 2H6.976c-.676 0-1.015 0-1.25.14a1 1 0 0 0-.439.541c-.087.26-.017.59.124 1.252"></path>
                       <path d="M5.9 12.48 5.371 10H1l1.8 8.466c.193.903.29 1.355.53 1.693a2 2 0 0 0 .835.677c.38.164.842.164 1.766.164h11.75c.887 0 1.33 0 1.7-.154a2 2 0 0 0 .824-.639c.242-.32.353-.748.575-1.607L23 10H10.075l.324 1.523a2.3 2.3 0 0 1-4.5.957"></path>
                    </svg>
                    <span>Корзина</span>
                </Link>
            </li>
            <li>
                <Link href='/' className='flex flex-col items-center text-xs font-bold  text-gray'>
                    <svg className='w-6 h-6 icon' fill="currentColor">
                        <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 3.876c-1.722 0-3.366 1.84-4.444 3.664-1.079 1.824-1.889 4.134-1.028 5.59.862 1.457 3.315 1.927 5.472 1.927s4.61-.47 5.47-1.926c.862-1.457.052-3.766-1.027-5.591S13.721 5.876 12 5.876"></path>
                    </svg>
                    <span>Маркет AI</span>
                </Link>
            </li>
            <li>
                <Link href='/profile' className='block shrink-0'>
                    <Image
                        src={ProfilePic}
                        alt='Профиль пользователя'
                        className='w-10 h-10 rounded-full object-cover'
                    />
                </Link>
            </li>
        </ul>
    )
}