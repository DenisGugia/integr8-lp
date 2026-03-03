import { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, useMotionTemplate, useSpring } from 'framer-motion';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'black';
}

export const GlassCard = ({ children, className, variant = 'default' }: GlassCardProps) => {
    const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const isDefault = variant === 'default';

    // Eight Sleep style sharp center, soft edge
    const backgroundValue = useMotionTemplate`radial-gradient(
    350px circle at ${mouseX}px ${mouseY}px,
    ${isDefault ? 'rgba(59,191,207,0.06)' : 'rgba(212,175,55,0.08)'},
    transparent 80%
  )`;

    const borderValue = useMotionTemplate`radial-gradient(
    200px circle at ${mouseX}px ${mouseY}px,
    ${isDefault ? 'rgba(59,191,207,0.5)' : 'rgba(212,175,55,0.6)'},
    transparent 100%
  )`;

    return (
        <div
            onMouseMove={handleMouseMove}
            className={cn(
                isDefault ? 'glass-card' : 'glass-card--black',
                'group relative isolate',
                className
            )}
        >
            <div className="relative z-10 h-full">{children}</div>

            {/* Background Soft Glow */}
            <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0"
                style={{ background: backgroundValue }}
            />

            {/* Masked Border Glow (Sharp) */}
            <motion.div
                className="absolute -inset-[1px] rounded-inherit pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 mask-exclude p-[1px]"
                style={{ background: borderValue }}
            />
        </div>
    );
};
