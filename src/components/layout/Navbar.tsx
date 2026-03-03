import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { CTAButton } from '../ui/CTAButton';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-4 left-1/2 -translate-x-1/2 w-[min(92vw,960px)] z-50 rounded-full px-7 py-3 transition-all duration-300",
                isScrolled
                    ? "bg-[rgba(59,191,207,0.06)] border border-[rgba(59,191,207,0.14)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_32px_rgba(0,0,0,0.6)]"
                    : "bg-transparent border border-transparent"
            )}
        >
            <div className="flex items-center justify-between">
                {/* Logo Placeholder */}
                <div className="flex items-center gap-2">
                    <img src="/logo_integr8_transparent.png" alt="INTEGR8" className="h-8 w-auto" />
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {['Como Funciona', 'Os 8 Pilares', 'INTEGR8 BLACK'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                            className="text-sm font-medium text-dark-secondary hover:text-brand-cyan transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <CTAButton variant="primary" className="px-6 py-2.5 text-sm h-auto" href="#formulario">
                    Traçar Meu Protocolo →
                </CTAButton>
            </div>
        </nav>
    );
};
