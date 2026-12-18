import Image from 'next/image';
import Link from 'next/link';
import ProfilePic from '@/assets/profilepic.jpg';
import { Button } from '@/shared/ui/Button';

export default function Profile(){
    return(
        <div className='flex flex-col w-full max-w-[750px] mx-auto px-4'>
            <div>
                {/* профиль и кнопки */}
                <div>
                    <div className='flex flex-row justify-between'>
                        <div className='flex flex-row items-center'>
                            <Image src={ProfilePic} alt='Изображение пользователя' width={44} height={44} className='rounded-full object-cover shrink-0 m-2'/>
                            <p className='text-md'>Иван Иванов</p>
                        </div>
                        <div className='flex flex-row gap-2 items-center'>
                            <div className='border flex items-center px-2 justify-center rounded-4xl cursor-pointer'>
                                <svg 
                                    viewBox='0 0 18 18'
                                    className='w-4 h-4'
                                    fill='none'
                                >
                                    <path fill="currentColor" d="M7.055 11.505h1.683l1.21-3.729h4.548q.004.111.004.223a6.5 6.5 0 1 1-4.319-6.125L8.785 6.176H4.61l-.52 1.6h4.176z"></path>
                                </svg>
                                <span className='text-sm'>Плюс</span>
                            </div>
                            <div>
                                <button className='cursor-pointer'>
                                    <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                        <path d='M12.974 2h-2l-.359 2.156A5.99 5.99 0 0 0 6.08 8.919l-.748 4.113a4 4 0 0 1-2.146 2.862L2.974 16v2c0 .79 2.065 1.477 5.081 1.802a4 4 0 0 0 7.838 0c3.017-.325 5.081-1.012 5.081-1.802v-2l-.21-.106a4 4 0 0 1-2.147-2.862l-.748-4.113a5.99 5.99 0 0 0-4.535-4.764zm.754 17.962a40 40 0 0 1-3.507 0A2 2 0 0 0 11.974 21a2 2 0 0 0 1.754-1.038M7.3 13.39l.748-4.113a3.991 3.991 0 0 1 7.853 0l.748 4.113a6 6 0 0 0 2.325 3.743v.03a9 9 0 0 1-1.06.297c-1.444.322-3.54.54-5.94.54-2.399 0-4.496-.218-5.94-.54a9 9 0 0 1-1.06-.297v-.03A6 6 0 0 0 7.3 13.39'></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex items-center gap-2 w-full mb-2'>
                    <Link href='/' className='flex-1 text-center'>
                        <div className='bg-darkgray rounded-2xl flex items-center justify-center py-3'>
                            <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                <path d="m12 22-9-5.196V7.196L12 2l9 5.196v9.608zm-7-6.351 7 4.041 2.999-1.731v-7.455L8.117 6.55 5 8.351zm5.12-10.254 6.879 3.951v7.458L19 15.65V8.35l-7-4.042z"></path>
                            </svg>
                        </div>
                        <span className='text-xs'>Заказы</span>
                    </Link>

                    <Link href='/' className='flex-1 text-center'>
                        <div className='bg-darkgray rounded-2xl flex items-center justify-center py-3'>
                            <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                <path fillRule='evenodd' d="M8 5a4 4 0 1 1 8 0h3.5L21 22H3L4.5 5zm4-2a2 2 0 0 1 2 2h-4a2 2 0 0 1 2-2M5.184 20 6.331 7H17.67l1.147 13z"></path>
                            </svg>
                        </div>
                        <span className='text-xs'>Покупки</span>
                    </Link>

                    <Link href='/' className='flex-1 text-center'>
                        <div className='bg-darkgray rounded-2xl flex items-center justify-center py-3'>
                            <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                <path fillRule='evenodd' d="m8.783 8.486-6.59.612a.66.66 0 0 0-.568.445c-.081.25 0 .523.198.696l4.972 4.373-1.455 6.462a.66.66 0 0 0 .248.679.66.66 0 0 0 .724.027L12 18.398l5.688 3.382a.66.66 0 0 0 .724-.027.66.66 0 0 0 .248-.68l-1.455-6.46 4.972-4.374a.66.66 0 0 0 .198-.696.66.66 0 0 0-.569-.445l-6.589-.612-2.616-6.082A.66.66 0 0 0 12 2a.66.66 0 0 0-.6.404zM12 6.07l-1.85 4.299-4.66.433 3.517 3.093-1.029 4.569L12 16.072l4.022 2.39-1.029-4.568 3.518-3.093-4.662-.433z"></path>
                            </svg>
                        </div>
                        <span className='text-xs'>Отзывы</span>
                    </Link>

                    <Link href='/' className='flex-1 text-center'>
                        <div className='bg-darkgray rounded-2xl flex items-center justify-center py-3'>
                            <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                <path d="m2 21 4.553-.828C8.028 20.703 9.83 21 12 21c8 0 11-4.03 11-9s-3-9-11-9S1 7.03 1 12c0 2.037.504 3.917 1.65 5.425zm2.775-4.083-.532-.702C3.423 15.135 3 13.715 3 12c0-2.083.62-3.743 1.863-4.9C6.123 5.927 8.316 5 12 5c3.685 0 5.877.927 7.137 2.1C20.381 8.257 21 9.917 21 12s-.62 3.743-1.863 4.9C17.877 18.073 15.684 19 12 19c-1.993 0-3.558-.273-4.768-.71l-.507-.182-2.24.407z"></path>
                            </svg>
                        </div>
                        <span className='text-xs'>Поддержка</span>
                    </Link>

                    <Link href='/' className='flex-1 text-center'>
                        <div className='bg-darkgray rounded-2xl flex items-center justify-center py-3'>
                            <svg viewBox='0 0 24 24' className='w-6 h-6' fill='currentColor'>
                                <path d="M12.002 20.002c3.3 0 6.133-1.997 7.357-4.849l1.839.788a10 10 0 0 1-9.196 6.061C6.478 22.002 2 17.524 2 12S6.478 1.998 12.002 1.998c3.54 0 6.652 1.84 8.43 4.615V3.427h2v7.145h-7.144V8.57h3.946a8.002 8.002 0 1 0-7.232 11.432"></path>
                            </svg>
                        </div>
                        <span className='text-xs'>Возвраты</span>
                    </Link>

                </div>

                {/* биг кнопки */}

                <div>
                    <div className='flex items-center gap-2 w-full'>
                        <Link href='/' className='flex-1'>
                            <div className='bg-darkgray rounded-2xl flex-col items-start py-2 px-3'>
                                <div className='w-14 h-14'>

                                </div>
                                <div className='m-0 p-0'>
                                    <p className='font-bold leading-none'>10 000 ₽</p>
                                    <p className='text-xs text-gray'>Для оплаты частями</p>
                                </div>
                            </div>
                            <div className='flex items-center justify-center'>
                                <span className='text-xs'>Сплит</span>
                            </div>
                        </Link>

                        <Link href='/' className='flex-1'>
                            <div className='bg-darkgray rounded-2xl flex-col items-start py-2 px-3'>
                                <div className='w-14 h-14'>

                                </div>
                                <div className='m-0 p-0'>
                                    <p className='font-bold leading-none'>Скидка</p>
                                    <p className='text-xs text-gray'>до -30%</p>
                                </div>
                            </div>
                            <div className='flex items-center justify-center'>
                                <span className='text-xs'>Карта Пэй</span>
                            </div>
                        </Link>

                        <Link href='/' className='flex-1'>
                            <div className='bg-darkgray rounded-2xl flex-col items-start py-2 px-3'>
                                <div className='w-14 h-14'>
                            
                                </div>
                                <div className='m-0 p-0'>
                                    <p className='font-bold leading-none'>До 983 000₽</p>
                                    <p className='text-xs text-gray'>Можно оформить за 5 минут</p>
                                </div>
                            </div>
                            <div className='flex items-center justify-center'>
                                <span className='text-xs'>Кредит</span>
                            </div>
                        </Link>    
                        
                    </div>
                </div>

                {/* Настройки */}

                
            </div>
        </div>
    );
}