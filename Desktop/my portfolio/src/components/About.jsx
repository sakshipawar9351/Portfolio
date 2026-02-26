import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from 'react-countup'

const stats = [
    { value: 6, label: 'Projects', suffix: '+' },
    { value: 3, label: 'Rocket Missions', suffix: '+' },
    { value: 1, label: 'Patent Filed', suffix: '' },
]

export default function About() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="about" className="py-24 bg-navy" ref={ref}>
            <div className="max-w-5xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    About <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Me</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                <motion.div
                    className="text-muted text-lg leading-relaxed max-w-3xl mx-auto mb-16 space-y-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p>
                        Goal-driven B.Tech Computer Science and Engineering student with strong foundations in
                        <span className="text-electric font-semibold"> programming</span>,{' '}
                        <span className="text-electric font-semibold">problem-solving</span>, and{' '}
                        <span className="text-electric font-semibold">collaborative teamwork</span>.
                        Passionate about applying technology to develop practical and efficient real-world solutions.
                        With a strong academic record <span className="text-white font-semibold">(CGPA: 8.63)</span>.
                    </p>
                    <p>
                        Gained hands-on experience through academic projects, including work in{' '}
                        <span className="text-electric font-semibold">rocketry avionics</span> and{' '}
                        <span className="text-electric font-semibold">sensor integration systems</span>.
                        Particularly interested in embedded systems and aerospace-related technologies, and eager to contribute technical skills while gaining industry experience.
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="bg-card border border-border rounded-xl p-8 text-center group hover:border-electric hover:-translate-y-2 hover:shadow-xl hover:shadow-black/30 transition-all duration-500"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                        >
                            <div className="text-5xl font-bold font-[var(--font-heading)] text-electric drop-shadow-[0_0_15px_var(--color-electric-glow)] mb-2">
                                {inView ? (
                                    <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                                ) : '0'}
                            </div>
                            <div className="text-sm uppercase tracking-widest text-muted">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
