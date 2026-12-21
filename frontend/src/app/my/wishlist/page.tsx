import Image from 'next/image';
import Wish from '@/assets/wish.png';

export default function WishlistPage(){
    return(
        <div className="py-20 flex flex-col items-center">
            <Image src={Wish} alt='Посылка' className='w-46 mb-4'/>
            <p className="font-bold text-xl">В избранном пока пусто</p>
            <p className='text-gray text-sm'>Присмотритесь к товарам, которые собрали для вас</p>
        </div>
    )
}