import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CTAButton } from '../ui/CTAButton';

export const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Tie animations to scroll depth
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Precision Nutrition / Eight Sleep cinematic fade
    const videoOpacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 0]);
    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[120vh] w-full flex flex-col items-center justify-start overflow-hidden pt-32 md:pt-48"
        >
            {/* Background Layer: Cinematic Fade out on scroll */}
            <motion.div
                style={{ opacity: videoOpacity, scale: videoScale }}
                className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none"
            >
                {/* Truer Black Gradient Overlay for perfect contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-dark-primary/60 via-dark-primary/30 to-dark-primary z-10" />
                <img
                    src="/hero_andrea.png"
                    alt="Athlete background"
                    className="w-full h-full object-cover grayscale brightness-50 contrast-125"
                />
            </motion.div>

            {/* Content Layer */}
            <motion.div
                style={{ y: contentY, opacity: contentOpacity }}
                className="relative z-20 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center"
            >
                {/* Subtle, highly technical label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 text-[11px] font-medium tracking-[0.2em] uppercase mb-10 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                        Metodologia Internacional
                    </span>
                </motion.div>

                {/* Headline: Eight Sleep typographical rhythm (tight, massive, precise) */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-7xl lg:text-[5.5rem] font-display uppercase leading-[0.9] tracking-tighter mb-8 max-w-4xl text-glow-subtle"
                >
                    Sua inteligência a serviço da sua <span className="text-brand-cyan text-glow">performance.</span>
                </motion.h1>

                {/* Subhead: Precision Nutrition clarity */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Domine os 8 pilares fundamentais. Protocolos ajustados semanalmente cruzando dados fisiológicos, tecnologia e feedback real.
                </motion.p>

                {/* Infinity 8 Symbol Integration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative group mb-14 cursor-pointer"
                >
                    <div className="absolute inset-0 bg-brand-cyan/20 blur-[80px] opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
                    <img
                        src="/ICONE LOGO.png"
                        alt="Integr8 Infinity Symbol"
                        className="w-24 md:w-32 h-auto relative z-10 mx-auto opacity-90 group-hover:opacity-100 group-hover:drop-shadow-[0_0_30px_rgba(59,191,207,0.6)] transition-all duration-700"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <CTAButton variant="primary" className="text-[15px]" href="#formulario">
                        Traçar Meu Protocolo
                    </CTAButton>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator: Minimalist vertical line */}
            <motion.div
                style={{ opacity: contentOpacity }}
                animate={{ height: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-brand-cyan via-brand-cyan/50 to-transparent"
            />
        </section>
    );
};
