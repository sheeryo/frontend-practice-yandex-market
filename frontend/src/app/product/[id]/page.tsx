import { Suspense } from 'react';
import { products } from '@/shared/mocks/products';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/shared/ui/Button';
import { ProductListRow } from '@/widgets/ProductListRow';

export function generateStaticParams(){
    return products.map((e)=>({
        id: String(e.id),
    }));
}

async function ProductContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = await params;
    const product = products.find((e)=>e.id===Number(id));

    if(!product) notFound();

    return(
        <div>
            <div className='grid grid-cols-[2fr_1fr] gap-4'>
                {/* левая колонка */}
                <div className='w-full min-w-0'>
                    {/* карточка товара */}
                    <div className='flex flex-col md:flex-row gap-6 p-4'>

                        <div className='relative shrink-0 w-[450px] h-[600px] rounded-xl overflow-hidden'>
                            <Image src={product.image} alt={product.title} fill className='object-cover' />
                        </div>

                        <div>
                            <div className='font-bold text-2xl'>
                                <h3>{product.title}</h3>
                            </div>
                            <div className='text-sm text-gray'>
                                <p><span className='text-yellow-400'>★★★★★</span> {product.rating} <span>(1К) · 5.1К купили</span></p>
                            </div>
                        </div>
                    </div>

                    <div className='mt-8 px-4'>
                        <h2 className='font-bold text-xl mb-4'>Еще может подойти</h2>
                        <ProductListRow />
                    </div>
                </div>

                

                {/* оплата */}
                <div className='w-full shrink-0 px-2'>
                    <div className='bg-darkgray w-full px-4 py-4 rounded-xl mb-3'>
                        <div className='mb-4'>

                            <div className='flex flex-row items-center'>
                                <p className='font-bold text-[#0bb35c] text-3xl mr-2'>
                                    {product.price} 
                                    <span className='text-sm'>₽</span>
                                </p>
                                <svg className="w-5 h-5 text-[#0bb35c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <rect width="20" height="14" x="2" y="5" rx="2" />
                                    <line x1="2" x2="22" y1="10" y2="10" />
                                </svg>
                                <p className='text-[#0bb35c] text-sm'>Пэй</p>
                            </div>

                        </div>

                        <div className='flex flex-row gap-2'>
                            <Button className='bg-lightgray text-white w-full py-4'>Купить сейчас</Button>
                            <Button className='bg-brand w-full py-4'>В корзину</Button>
                        </div>
                    </div>

                    <div className='bg-darkgray w-full px-4 py-4 rounded-xl'>
                        <p className='text-md'>Доставка Маркета</p>
                        <p className='text-sm text-[#e8912e] mb-4'>Закажите до 00:00 - доставим завтра</p>

                        <ol className='list-disc pl-4 marker:text-gray mb-4'>
                            <li className='text-sm'>
                                <span className='font-bold'>Завтра</span>
                                <span className='text-gray'>, курьер 99₽ <br />Москва</span>
                            </li>
                            <li className='text-sm'>
                                <span className='font-bold'>Послезавтра</span>
                                <span className='text-gray'>, по клику 0₽ <br />Москва<br />15-30 мин. курьером в удобный момент</span>
                            </li>
                            <li className='text-sm'>
                                <span className='font-bold'>Завтра</span>
                                <span className='text-gray'>, пункт выдачи 0₽ <br />Москва</span>
                            </li>
                        </ol>

                        <div className='flex flex-row justify-between mb-4'>
                            <Link href='/'>
                                <p className='text-gray text-sm'>Быстрый вовзрат</p>
                            </Link>
                            <Link href='/'>
                                <p className='text-gray text-sm'>О возратах</p>
                            </Link>
                        </div>
                        <div className='-mx-4 px-4 pt-2 flex gap-2 items-center border-t border-[#4f4e4d]'>
                            <div>
                                <svg
                                    viewBox="0 0 20 20"
                                    className="h-4 w-4 fill-current"
                                >
                                    <path d="M17.6477 9.18457L16.1477 9.18457L16.1477 9.18457H17.6477ZM10 1.53691L10 3.03691L10 1.53691ZM2.35234 9.18457L3.85234 9.18457L2.35234 9.18457ZM10.0022 18.5768L10.0022 17.0768L10.0022 17.0768L10.0022 18.5768ZM7.53524 16.4264L7.05206 17.8464L7.53524 16.4264ZM7.78786 16.666L9.17876 16.1044L7.78786 16.666ZM12.4721 16.4238L12.9568 17.8434L12.4721 16.4238ZM12.22 16.6631L10.8294 16.1008L12.22 16.6631ZM16.1477 9.18457C16.1477 11.8821 14.4094 14.1775 11.9875 15.0043L12.9568 17.8434C16.556 16.6146 19.1477 13.2042 19.1477 9.18457L16.1477 9.18457ZM10 3.03691C13.3953 3.03691 16.1477 5.78931 16.1477 9.18457L19.1477 9.18457C19.1477 4.13246 15.0521 0.0369079 10 0.0369076L10 3.03691ZM3.85234 9.18457C3.85234 5.78931 6.60474 3.03691 10 3.03691L10 0.0369076C4.94788 0.036907 0.852336 4.13246 0.852336 9.18457L3.85234 9.18457ZM8.01841 15.0063C5.59347 14.1812 3.85234 11.8843 3.85234 9.18457L0.852336 9.18457C0.852336 13.2075 3.44827 16.6202 7.05206 17.8464L8.01841 15.0063ZM10.0022 17.0768C9.89274 17.0768 9.79638 17.047 9.65666 16.9058C9.48996 16.7372 9.32263 16.4607 9.17876 16.1044L6.39696 17.2276C6.78813 18.1964 7.809 20.0768 10.0022 20.0768L10.0022 17.0768ZM10.8294 16.1008C10.6851 16.4576 10.5172 16.7352 10.3496 16.9046C10.2089 17.0468 10.1118 17.0768 10.0022 17.0768L10.0022 20.0768C12.1967 20.0767 13.219 18.194 13.6106 17.2254L10.8294 16.1008ZM7.05206 17.8464C6.74944 17.7434 6.51298 17.5149 6.39696 17.2276L9.17876 16.1044C8.97177 15.5918 8.55107 15.1875 8.01841 15.0063L7.05206 17.8464ZM11.9875 15.0043C11.4561 15.1857 11.0363 15.5892 10.8294 16.1008L13.6106 17.2254C13.4947 17.5122 13.2587 17.7403 12.9568 17.8434L11.9875 15.0043Z" />
                                    <circle cx="9.99999" cy="9.18456" r="1.56249" stroke="currentColor" strokeWidth="1.5"></circle>
                                </svg>
                            </div>
                            <div>
                                <p className='font-bold text-sm'>Укажите адрес</p>
                                <p className='text-xs text-gray'>Уточним дату и стоимость доставки</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <div>
            <Suspense fallback={<div className='p-4 text-gray'>Загрузка товара...</div>}>
                <ProductContent params={params} />
            </Suspense>
        </div>
    );
}