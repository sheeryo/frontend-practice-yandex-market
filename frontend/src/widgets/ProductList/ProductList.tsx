import { products } from '@/shared/mocks/products';
import { ProductCard } from '@/entities/ProductCard';

export function ProductList(){
    return(
        <div className="grid grid-cols-2 gap-4 py-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {products.map((e)=><ProductCard key={e.id} product={e} />)}
        </div>
    );
}