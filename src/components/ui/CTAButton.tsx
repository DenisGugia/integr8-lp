import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

interface CTAButtonProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'primary' | 'light' | 'black';
    onClick?: () => void;
    href?: string;
}

export const CTAButton = ({ children, className, variant = 'primary', onClick, href }: CTAButtonProps) => {
    const baseStyles = "relative px-10 py-4 rounded-full font-semibold text-[15px] tracking-wide overflow-hidden transition-all duration-500 group inline-flex items-center justify-center";

    // Precision Nutrition / Eight Sleep premium outer glow technique
    const variants = {
        primary: "bg-brand-cyan text-dark-primary hover:bg-white shadow-[0_0_0_1px_rgba(59,191,207,1),0_0_30px_rgba(59,191,207,0.3)] hover:shadow-[0_0_0_1px_white,0_0_50px_rgba(255,255,255,0.4)]",
        light: "bg-brand-cyan text-white shadow-[0_0_0_1px_rgba(59,191,207,1),0_0_30px_rgba(59,191,207,0.3)]",
        black: "bg-gold text-black shadow-[0_0_0_1px_rgba(212,175,55,1),0_0_30px_rgba(212,175,55,0.25)] hover:bg-[#F2D16B] hover:shadow-[0_0_0_1px_#F2D16B,0_0_50px_rgba(242,209,107,0.4)]"
    };

    const content = (
        <span className="relative z-10 flex items-center gap-2">
            {children}
        </span>
    );

    const shimmer = (
        <span className="absolute inset-0 pointer-events-none w-full h-full">
            <span className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[30deg] group-hover:left-[200%] transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)]" />
        </span>
    );

    const buttonClass = cn(baseStyles, variants[variant], className);

    if (href) {
        return (
            <motion.a
                href={href}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={buttonClass}
            >
                {shimmer}
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button
            onClick={onClick}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={buttonClass}
        >
            {shimmer}
            {content}
        </motion.button>
    );
};
