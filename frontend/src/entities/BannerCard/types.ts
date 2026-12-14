import { StaticImageData } from "next/image";

export interface Banner{
    id: number,
    image: string | StaticImageData,
    title: string,
    current: boolean,
}