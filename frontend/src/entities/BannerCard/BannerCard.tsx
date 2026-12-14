import Image from 'next/image';
import Link from 'next/link';
import type { Banner } from './types';

export function BannerCard({ banner }: {banner: Banner}){
    return(
        <Link href='/' draggable={false} className='shrink-0 select-none'>
            <div className='rounded-xl w-[630px] h-[255px] bg-gray-100'>
                {banner.image ? (
                    <Image src={banner.image} alt={banner.title} width={700} height={350} className='object-contain rounded-xl'/>
                ) : ( 
                    <div className='flex h-full w-full items-center justify-center text-gray'>
                        {banner.title || 'Banner'}
                    </div>
                )}
            </div>
        </Link>
    )

}