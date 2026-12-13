import Image from "next/image";
import { Header } from '@/widgets/Header/Header'
import { ProductList } from "@/widgets/ProductList";
export default function Home() {
  return (
    <div>
      <ProductList />
      
    </div>
  );
}
