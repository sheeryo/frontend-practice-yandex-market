import Image from 'next/image';
import SearchLogo from '@/assets/search-button.svg';

export function SearchBar(){
    return(
        <div className="w-full flex flex-row items-center border-3 border-brand rounded-xl px-3 py-2">
            <Image 
                src={SearchLogo}
                alt="Поиск"
                className='h-4 w-auto invert opacity-50 mr-2'
            />
            <input 
                type="search"
                placeholder="Найти товары"
                className='outline-none text-white'
            />
        </div>
    )
}