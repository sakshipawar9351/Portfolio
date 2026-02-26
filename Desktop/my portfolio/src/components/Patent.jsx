import { motion } from 'framer-motion'

export default function Patent() {
    return (
        <section id="patent" className="py-24 bg-navy">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    className="relative bg-[radial-gradient(circle_at_center,_rgba(125,42,232,0.12),rgba(16,20,35,0.8))] border border-electric rounded-2xl p-10 sm:p-14 text-center overflow-hidden shadow-[0_0_40px_rgba(0,212,255,0.12)]"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 bg-electric/10 border border-electric text-electric rounded-full text-sm font-semibold uppercase tracking-wider mb-8">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-electric" />
                        </span>
                        Patent Filed
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold font-[var(--font-heading)] mb-6 bg-gradient-to-r from-white to-electric bg-clip-text text-transparent">
                        Gyration-Based Parachute Deployment System for Precise Rocketry
                    </h2>

                    <p className="text-lg font-[var(--font-heading)] text-muted mb-3">
                        Application Number: <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">202421088423</span>
                    </p>
                    <p className="text-muted max-w-xl mx-auto">
                        An innovative system designed to improve the precision of rocket recovery through gyration-based deployment mechanisms.
                    </p>

                    {/* Background glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,_rgba(125,42,232,0.2)_0%,transparent_70%)] pointer-events-none -z-10" />
                </motion.div>
            </div>
        </section>
    )
}
