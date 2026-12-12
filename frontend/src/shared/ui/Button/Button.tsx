import { ButtonHTMLAttributes, ReactNode } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    children: ReactNode;
    className?: string;
}

export function Button({children, className = '', ...props}: ButtonProps){
    return(
        <button
            className={`inline-flex items-center justify-center rounded-xl px-4 py-2 bg-brand text-black cursor-pointer ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}