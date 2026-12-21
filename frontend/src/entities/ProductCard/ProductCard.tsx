import Image from 'next/image';
import Link from 'next/link';
import type { Product } from './types';

export function ProductCard({ product }: { product: Product }){
    return(
        <Link href={`/product/${product.id}`}>
            <div>
                <div className='relative overflow-hidden rounded-xl w-full h-[200px] md:h-[300px] shrink-0'>
                    <Image src={product.image} alt={product.title} fill className='object-cover'/>
                </div>
                <div className='flex items-center justify-center'>
                    <p className='text-gray'>•••••</p>
                </div>
                <div>
                    <h3>{product.title}</h3>
                    <div className='flex gap-1 items-center'>
                        <p className='font-bold text-[#0bb35c] text-xl'>
                            {product.price} 
                            <span className='text-sm'>₽</span>
                        </p>
                        <svg className="w-4 h-4 text-[#0bb35c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect width="20" height="14" x="2" y="5" rx="2" />
                            <line x1="2" x2="22" y1="10" y2="10" />
                        </svg>
                        <p className='text-[#0bb35c] text-xs'>Пэй</p>
                    </div>
                </div>
            </div>
        </Link>
    );
}