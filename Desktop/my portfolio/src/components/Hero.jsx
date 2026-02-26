import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function Hero() {
    const [init, setInit] = useState(false)

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine)
        }).then(() => setInit(true))
    }, [])

    const particlesOptions = useMemo(() => ({
        fullScreen: { enable: false },
        particles: {
            number: { value: 60, density: { enable: true, area: 900 } },
            color: { value: '#00d4ff' },
            shape: { type: 'circle' },
            opacity: { value: 0.25 },
            size: { value: { min: 1, max: 3 } },
            links: { enable: true, distance: 150, color: '#7d2ae8', opacity: 0.15, width: 1 },
            move: { enable: true, speed: 1.5, direction: 'none', outModes: { default: 'out' } },
        },
        interactivity: {
            events: {
                onHover: { enable: true, mode: 'grab' },
                resize: { enable: true },
            },
            modes: { grab: { distance: 140, links: { opacity: 0.4 } } },
        },
        detectRetina: true,
    }), [])

    const scrollTo = (href) => {
        const el = document.querySelector(href)
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
    }

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-navy)_0%,_var(--color-dark)_70%)]" />

            {/* Particles */}
            {init && (
                <Particles
                    id="hero-particles"
                    className="absolute inset-0 z-[1]"
                    options={particlesOptions}
                />
            )}

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                <motion.h1
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Driven by <span className="text-electric drop-shadow-[0_0_15px_var(--color-electric-glow)]">Curiosity</span>,{' '}
                    Powered by <span className="text-electric drop-shadow-[0_0_15px_var(--color-electric-glow)]">Technology</span>,{' '}
                    Reaching for the <span className="text-electric drop-shadow-[0_0_15px_var(--color-electric-glow)]">Sky</span>
                </motion.h1>

                <motion.p
                    className="text-lg text-muted max-w-2xl mx-auto mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Computer Science Engineer specializing in avionics systems, embedded programming, and intelligent software solutions.
                </motion.p>

                <motion.div
                    className="flex flex-wrap gap-4 justify-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                >
                    <button
                        onClick={() => scrollTo('#projects')}
                        className="px-8 py-3 border border-electric text-electric font-[var(--font-heading)] font-semibold uppercase tracking-wider rounded cursor-pointer transition-all duration-300 hover:bg-electric/20 hover:shadow-[0_0_25px_var(--color-electric-glow)] hover:scale-105"
                    >
                        View Projects
                    </button>
                    <button
                        onClick={() => scrollTo('#contact')}
                        className="px-8 py-3 border border-muted text-white font-[var(--font-heading)] font-semibold uppercase tracking-wider rounded cursor-pointer transition-all duration-300 hover:border-white hover:bg-white/10 hover:scale-105"
                    >
                        Contact Me
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
            >
                <div className="w-7 h-11 border-2 border-muted rounded-full flex justify-center">
                    <motion.div
                        className="w-1 h-2 bg-electric rounded-full mt-2"
                        animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    )
}
