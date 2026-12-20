import Link from 'next/link';
import Image from 'next/image';
import { link } from 'fs';

export function Footer(){
    const linkClass = 'transition-colors duration-300 hover:text-[#f5523a]';
    const categories = [
        {id: 1, title: 'Досуг и развлечения', link: '/'},
        {id: 2, title: 'Мебель', link: '/'},
        {id: 3, title: 'Бытовая техника', link: '/'},
        {id: 4, title: 'Гигиена', link: '/'},
        {id: 5, title: 'Электроника', link: '/'},
        {id: 6, title: 'Одежда и обувь', link: '/'},
        {id: 7, title: 'Товары для дома', link: '/'},
        {id: 8, title: 'Аптека', link: '/'},
    ]
    
    return(
        <>
            <div className="-mx-48 px-48 border-t border-[#3e3d3c] py-8 my-24 grid grid-cols-4 gap-12">

                <div className="flex flex-col">
                    <h3 className='font-bold text-2xl'>Покупайте в приложении, так еще удобнее</h3>
                    <div className="flex flex-row gap-2 my-6">
                        <div className='w-[56px] h-[56px] shrink-0 bg-gray rounded-xl'></div>
                        <div className='w-[56px] h-[56px] shrink-0 bg-gray rounded-xl'></div>
                        <div className='w-[56px] h-[56px] shrink-0 bg-gray rounded-xl'></div>
                        <div className='w-[56px] h-[56px] shrink-0 bg-gray rounded-xl'></div>
                    </div>
                </div>

                <div>
                    <p className='font-bold mb-4'>Категории</p>
                    <ul>
                        {categories.map((e)=><Link href={e.link} key={e.id}><li className={`text-gray ${linkClass} mb-2 text-sm`}>{e.title}</li></Link>)}
                    </ul>
                </div>
            </div>  

            <div>
                <div className='flex flex-row justify-between items-center py-8'>
                    <div className='flex gap-8'>
                        <Link href='/'>
                            <p className={`text-sm text-gray ${linkClass}`}>Статистика</p>
                        </Link>
                        <Link href='/'>
                            <p className={`text-sm text-gray ${linkClass}`}>Пользовательское соглашение</p>
                        </Link>
                    </div>

                    <div className='flex flex-col items-end'>
                        <p className='text-sm text-gray'></p>
                        <p className='text-sm text-gray'>Это демонстрационный сайт для пет-проекта.</p>
                    </div>
                </div>
            </div>
        </>
    );
}