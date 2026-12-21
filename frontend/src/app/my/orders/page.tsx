import Image from 'next/image';
import Box from '@/assets/box.webp';

export default function OrdersPage(){
    return(
        <div className="py-20 flex flex-col items-center">
            <Image src={Box} alt='Посылка' className='w-46 mb-4'/>
            <p className="font-bold text-xl">Нет активных заказов</p>
            <p className='text-gray text-sm'>Здесь будут заказы, которые едут или ждут получения</p>
        </div>
    )
}