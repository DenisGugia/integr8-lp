import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlassCard } from '../ui/GlassCard';

type PillarId = 'biomecanica' | 'metabolismo' | 'nutricao' | 'neurologia' | 'descanso' | 'monitoramento' | 'tecnologia' | 'psicologia';

interface PillarConfig {
    id: PillarId;
    title: string;
    desc: string;
    mappedParts: string[]; // IDs inside the SVG
}

const PILLARS: PillarConfig[] = [
    { id: 'biomecanica', title: 'Biomecânica', desc: 'Análise vetorial', mappedParts: ['legs', 'arms'] },
    { id: 'metabolismo', title: 'Metabolismo', desc: 'Oxidação severa', mappedParts: ['core'] },
    { id: 'nutricao', title: 'Nutrição', desc: 'Sincronia glicêmica', mappedParts: ['stomach'] },
    { id: 'neurologia', title: 'Neurologia', desc: 'Drive motor', mappedParts: ['head'] },
    { id: 'descanso', title: 'Descanso', desc: 'Supercompensação', mappedParts: ['fullbody'] },
    { id: 'monitoramento', title: 'Monitoramento', desc: 'Load metrics', mappedParts: ['chest', 'heart'] },
    { id: 'tecnologia', title: 'Tecnologia', desc: 'Algoritmo preditivo', mappedParts: ['devices'] },
    { id: 'psicologia', title: 'Psicologia', desc: 'Aderência extrema', mappedParts: ['head'] },
];

export const HeatMapPillars = () => {
    const [activeHover, setActiveHover] = useState<PillarId | null>(null);

    // Helper to check if a specific SVG part should be highlighted
    const isHighlighted = (partId: string) => {
        if (!activeHover) return false;
        const pillar = PILLARS.find(p => p.id === activeHover);
        return pillar?.mappedParts.includes(partId) || pillar?.mappedParts.includes('fullbody');
    };

    const getStyle = (partId: string) => ({
        fill: isHighlighted(partId) ? '#3BBFCF' : 'transparent',
        fillOpacity: isHighlighted(partId) ? 0.85 : 0,
        stroke: isHighlighted(partId) ? '#3BBFCF' : 'rgba(59,191,207,0.15)',
        strokeWidth: isHighlighted(partId) ? '2' : '1',
        filter: isHighlighted(partId) ? 'drop-shadow(0 0 12px rgba(59,191,207,0.8))' : 'none',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    });

    return (
        <section id="os-8-pilares" className="py-32 relative z-10 bg-dark-primary border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4">

                <div className="text-center mb-24">
                    <span className="text-brand-cyan text-[11px] font-bold tracking-[0.2em] uppercase mb-4 block">
                        A Anatomia do Método
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-6">
                        Os <span className="text-glow">8 Pilares</span> Integrados
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">
                        Passe o mouse sobre os pilares para visualizar o Heat Map fisiológico em tempo real.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">

                    {/* Left Column (4 Cards) */}
                    <div className="flex flex-col gap-4 order-2 lg:order-1">
                        {PILLARS.slice(0, 4).map((p) => (
                            <GlassCard
                                key={p.id}
                                className="p-6 transition-transform duration-500 hover:scale-[1.02] cursor-default"
                            >
                                <div
                                    className="absolute inset-0 z-20"
                                    onMouseEnter={() => setActiveHover(p.id)}
                                    onMouseLeave={() => setActiveHover(null)}
                                />
                                <h3 className={cn(
                                    "text-lg font-display mb-1 transition-colors duration-500",
                                    activeHover === p.id ? "text-brand-cyan text-glow" : "text-slate-200"
                                )}>
                                    {p.title}
                                </h3>
                                <p className="text-sm text-slate-500 font-light">{p.desc}</p>
                            </GlassCard>
                        ))}
                    </div>

                    {/* Center: Interactive SVG Silhouette (Eight Sleep Heatmap Style) */}
                    <div className="order-1 lg:order-2 flex justify-center py-12 lg:py-0 relative h-[600px] w-full items-center">
                        {/* Ambient Background Glow based on hover */}
                        <div
                            className={cn(
                                "absolute inset-0 bg-brand-cyan/20 blur-[100px] rounded-full transition-opacity duration-1000",
                                activeHover ? "opacity-60" : "opacity-0"
                            )}
                        />

                        <svg
                            viewBox="0 0 200 500"
                            className="w-full h-full max-h-[600px] drop-shadow-2xl relative z-10"
                            style={{ filter: "drop-shadow(0 0 40px rgba(0,0,0,0.8))" }}
                        >
                            {/* HEAD */}
                            <g id="head" style={getStyle('head')}>
                                <circle cx="100" cy="50" r="30" />
                                {/* Brain/Neurology detail lines */}
                                {isHighlighted('head') && (
                                    <path d="M 85 40 Q 100 20 115 40" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.5" />
                                )}
                            </g>

                            {/* CHEST / CORE */}
                            <g id="chest" style={getStyle('chest')}>
                                <path d="M 70 85 L 130 85 L 140 160 L 60 160 Z" />
                            </g>
                            <g id="heart" style={getStyle('heart')}>
                                {/* Representing the heart / metrics center */}
                                <circle cx="110" cy="110" r="12" />
                                {isHighlighted('heart') && (
                                    <circle cx="110" cy="110" r="18" fill="none" stroke="#fff" strokeWidth="1" className="animate-ping" />
                                )}
                            </g>

                            <g id="core" style={getStyle('core')}>
                                <path d="M 60 165 L 140 165 L 130 240 L 70 240 Z" />
                            </g>
                            <g id="stomach" style={getStyle('stomach')}>
                                {/* Inner stomach area for nutrition */}
                                <ellipse cx="100" cy="200" rx="25" ry="35" />
                            </g>

                            {/* ARMS */}
                            <g id="arms" style={getStyle('arms')}>
                                {/* Left Arm */}
                                <path d="M 65 90 Q 30 150 40 250" fill="none" />
                                <path d="M 65 90 Q 30 150 40 250" strokeWidth="15" strokeLinecap="round" />
                                {/* Right Arm */}
                                <path d="M 135 90 Q 170 150 160 250" fill="none" />
                                <path d="M 135 90 Q 170 150 160 250" strokeWidth="15" strokeLinecap="round" />
                            </g>

                            {/* LEGS */}
                            <g id="legs" style={getStyle('legs')}>
                                {/* Left Leg */}
                                <path d="M 75 250 L 80 450" fill="none" />
                                <path d="M 75 250 L 80 450" strokeWidth="22" strokeLinecap="round" />
                                {/* Right Leg */}
                                <path d="M 125 250 L 120 450" fill="none" />
                                <path d="M 125 250 L 120 450" strokeWidth="22" strokeLinecap="round" />
                            </g>

                            {/* DEVICES (Smartwatch tracking) */}
                            <g id="devices" style={getStyle('devices')}>
                                <rect x="25" y="235" width="30" height="15" rx="4" />
                                {isHighlighted('devices') && (
                                    <text x="40" y="246" fontSize="6" fill="#000" textAnchor="middle" fontWeight="bold">98%</text>
                                )}
                            </g>

                        </svg>
                    </div>

                    {/* Right Column (4 Cards) */}
                    <div className="flex flex-col gap-4 order-3">
                        {PILLARS.slice(4, 8).map((p) => (
                            <GlassCard
                                key={p.id}
                                className="p-6 transition-transform duration-500 hover:scale-[1.02] cursor-default"
                            >
                                <div
                                    className="absolute inset-0 z-20"
                                    onMouseEnter={() => setActiveHover(p.id)}
                                    onMouseLeave={() => setActiveHover(null)}
                                />
                                <h3 className={cn(
                                    "text-lg font-display mb-1 transition-colors duration-500",
                                    activeHover === p.id ? "text-brand-cyan text-glow" : "text-slate-200"
                                )}>
                                    {p.title}
                                </h3>
                                <p className="text-sm text-slate-500 font-light">{p.desc}</p>
                            </GlassCard>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
