import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Credentials } from './components/sections/Credentials'
import { HeatMapPillars } from './components/sections/HeatMapPillars'
import { TheSystem3D } from './components/sections/TheSystem3D'

function App() {
    return (
        <div className="relative min-h-screen bg-dark-primary selection:bg-brand-cyan/20 selection:text-brand-cyan overflow-x-hidden">
            {/* High-fidelity Noise Overlay (Eight Sleep Style) */}
            <div className="fixed inset-0 z-[100] bg-noise-fine" />

            <Navbar />

            <main>
                <Hero />
                <Credentials />

                {/* Advanced Interactive Sections */}
                <HeatMapPillars />
                <TheSystem3D />
            </main>

            {/* Footer Placeholder */}
            <footer className="py-20 border-t border-white/5 bg-dark-primary text-center text-[10px] text-slate-600 uppercase tracking-[0.3em]">
                INTEGR8 © 2026 — TODOS OS DIREITOS RESERVADOS
            </footer>
        </div>
    )
}

export default App
