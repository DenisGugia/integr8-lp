import { motion } from 'framer-motion';

export const Credentials = () => {
    const badges = [
        { name: 'ISSA Certified', icon: '/issa-badges/certified.png' }, // Placeholders
        { name: 'ISSA Nutrition', icon: '/issa-badges/nutrition.png' },
        { name: 'ISSA Strength', icon: '/issa-badges/strength.png' },
    ];

    return (
        <section className="py-12 border-y border-white/5 bg-dark-secondary relative z-10">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                    <p className="text-xs font-display tracking-[0.2em] text-slate-500 uppercase w-full text-center mb-4 md:mb-0 md:w-auto">
                        Credenciamento Internacional
                    </p>
                    {badges.map((badge, i) => (
                        <motion.div
                            key={badge.name}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3"
                        >
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[10px] font-bold">
                                ISSA
                            </div>
                            <span className="text-sm font-medium tracking-tight text-slate-300">{badge.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
