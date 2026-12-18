import Image from "next/image";
import { Header } from '@/widgets/Header/Header'
import { ProductList } from "@/widgets/ProductList";
import { BannerCarousel } from "@/widgets/BannerCarousel";
export default function Home() {
  return (
    <div>
      <BannerCarousel />
      <ProductList />
      
    </div>
  );
}
