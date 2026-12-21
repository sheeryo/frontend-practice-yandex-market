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
        {id: 8, title: 'Аптека', link: '/'}, {id: 9, title: 'Красота и уход', link: '/'}, {id: 10, title: 'Хобби и творчество', link: '/'},  {id: 11, title: 'Дача и сад', link: '/'},  {id: 12, title: 'Книги', link: '/'}, 
        {id: 13, title: 'Товары для школы и офиса', link: '/'}, {id: 14, title: 'Спортивные товары', link: '/'}, {id: 15, title: 'Товары для животных', link: '/'}, {id: 16, title: 'Строительство и ремонт', link: '/'},
        {id: 17, title: 'Детские товары', link: '/'}, {id: 18, title: 'Ювелирные украшения', link: '/'},
    ]
    const forBuyers = [
        {id: 1, title: 'Как выбрать товар', link: '/'},
        {id: 2, title: 'Оплата и доставка', link: '/'},
        {id: 3, title: 'Покупайте как юрлицо', link: '/'},
        {id: 4, title: 'О сервисе', link: '/'},
        {id: 5, title: 'Возвраты', link: '/'},
        {id: 6, title: 'Журнал Маркета', link: '/'},
        {id: 7, title: 'Вишлисты', link: '/'},

    ]
    const forSellers = [
        {id: 1, title: 'Личный кабинет продавца', link: '/'},
        {id: 2, title: 'Продавайте на Маркете', link: '/'},
        {id: 3, title: 'Документация для партнёров', link: '/'},
        {id: 4, title: 'Сайт для партнёров', link: '/'},
    ]
    const cooperation = [
        {id: 1, title: 'Новости компании', link: '/'},
        {id: 2, title: 'Реферальная программа', link: '/'},
        {id: 3, title: 'Производителям', link: '/'},
        {id: 4, title: 'Пункт выдачи заказов', link: '/'},
        {id: 5, title: 'Маркет нанимает', link: '/'},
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

                    <div className='mt-20'>
                        <div className='w-24 h-24 bg-gray rounded-xl mb-4'>

                        </div>
                        <p className='text-sm text-gray'>Наведите камеру на QR-код, чтобы скачать приложение</p>
                    </div>
                </div>

                <div>
                    <p className='font-bold mb-4'>Категории</p>
                    <ul>
                        {categories.map((e)=><Link href={e.link} key={e.id}><li className={`text-gray ${linkClass} mb-2 text-sm`}>{e.title}</li></Link>)}
                    </ul>
                </div>

                <div>
                    <div className='mb-24'>
                        <p className='font-bold mb-4'>Покупателям</p>
                        <ul>
                            {forBuyers.map((e)=><Link href={e.link} key={e.id}><li className={`text-gray ${linkClass} mb-2 text-sm`}>{e.title}</li></Link>)}
                        </ul>
                    </div>
                    <div>
                        <p className='font-bold mb-4'>Продавцам</p>
                        <ul>
                            {forSellers.map((e)=><Link href={e.link} key={e.id}><li className={`text-gray ${linkClass} mb-2 text-sm`}>{e.title}</li></Link>)}
                        </ul>
                    </div>
                </div>

                <div>
                    <div className='mb-24'>
                        <p className='font-bold mb-4'>Сотрудничество</p>
                        <ul>
                            {forBuyers.map((e)=><Link href={e.link} key={e.id}><li className={`text-gray ${linkClass} mb-2 text-sm`}>{e.title}</li></Link>)}
                        </ul>
                    </div>
                    <div>
                        <p className='font-bold mb-4'>Мы в соцсетях</p>
                        <Link href='https://vk.ru/'><p className={`text-gray ${linkClass} mb-2 text-sm`}>Вконтакте</p></Link>
                    </div>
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