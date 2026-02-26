import { motion } from 'framer-motion'
import { FaRocket, FaCertificate, FaFlag, FaShieldAlt } from 'react-icons/fa'

const achievements = [
    { icon: <FaFlag />, title: 'Regatta Competition 2.0 – IIT Bombay', year: '2024', desc: 'Designed, built, and flew a remote-controlled airship as a team. Gained hands-on experience in airship design, basic electronics, testing, and teamwork.' },
    { icon: <FaRocket />, title: 'Multiple Successful Experimental Rocket Launches' },
    { icon: <FaCertificate />, title: 'Rocketry Workshop Certificate', desc: 'Certified instructor across two workshops at Cambridge University, Bangalore & GGU University, Andhra Pradesh.' },
    { icon: <FaShieldAlt />, title: 'Zero Trust Security Architecture – Zscaler Academy', desc: 'Certified in Zero Trust Security Architecture through Zscaler Academy.' },
]

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 bg-dark">
            <div className="max-w-6xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Recognition & <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Achievements</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievements.map((a, i) => (
                        <motion.div
                            key={a.title}
                            className="bg-card border border-border rounded-xl p-6 group hover:border-electric hover:-translate-y-2 hover:shadow-xl hover:shadow-black/30 transition-all duration-500"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className="text-3xl text-purple mb-4 group-hover:text-electric group-hover:scale-110 transition-all duration-300 group-hover:drop-shadow-[0_0_10px_var(--color-electric-glow)]">
                                {a.icon}
                            </div>
                            <h3 className="text-lg font-bold font-[var(--font-heading)] mb-2 leading-snug">{a.title}</h3>
                            {a.year && <p className="text-sm text-electric">{a.year}</p>}
                            {a.desc && <p className="text-sm text-muted mt-2">{a.desc}</p>}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
