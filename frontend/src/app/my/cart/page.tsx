import Image from 'next/image';
import Box from '@/assets/box.webp';
import Link from 'next/link'
import { Button } from '@/shared/ui/Button';

export default function CartPage(){
    return(
        <div className="py-20 flex flex-col items-center">
            <p className="font-bold text-xl">Корзина пустая</p>
            <p className='text-gray text-sm'>А скидок полно - забегайте посмотреть</p>
            <Link href='/'>
                <Button className='mt-4 w-40 text-sm'>
                    За скидками
                </Button>
            </Link>
        </div>
    )
}