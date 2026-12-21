import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button';
import { SearchBar } from '@/shared/ui/SearchBar';
import { HeaderMenu } from '@/shared/ui/HeaderMenu';

export function Header(){
    return(
        <header className="w-full">
            <div className='flex justify-between items-center gap-4 py-3 mx-auto w-full'>
                <div>
                    <Logo />
                </div>

                <Button className='border-3 border-brand'>
                    Каталог
                </Button>

                <div className='min-w-46 flex-1'>
                    <SearchBar />
                </div>

                <div className='shrink-0'>
                    <HeaderMenu />
                </div>

            </div>
        </header>
    );
}