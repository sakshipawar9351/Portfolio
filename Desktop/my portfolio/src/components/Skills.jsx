import { motion } from 'framer-motion'
import { FaCode, FaGlobe, FaMicrochip, FaTools } from 'react-icons/fa'

const skills = [
    {
        icon: <FaCode />,
        title: 'Programming',
        items: ['C / C++', 'Python', 'Java'],
        level: 90,
    },
    {
        icon: <FaGlobe />,
        title: 'Web Development',
        items: ['HTML / CSS', 'JavaScript', 'Node.js'],
        level: 85,
    },
    {
        icon: <FaMicrochip />,
        title: 'Core Expertise',
        items: ['Embedded Systems', 'Avionics & Telemetry', 'Sensor Integration'],
        level: 95,
    },
    {
        icon: <FaTools />,
        title: 'Tools & DB',
        items: ['Git / GitHub', 'MySQL / MongoDB', 'Zero Trust Security'],
        level: 80,
    },
]

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-dark">
            <div className="max-w-6xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Technical <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Arsenal</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, i) => (
                        <motion.div
                            key={skill.title}
                            className="bg-card border border-border rounded-xl p-8 text-center group hover:border-electric hover:-translate-y-3 hover:shadow-xl hover:shadow-black/30 transition-all duration-500 overflow-hidden relative"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.12 }}
                        >
                            {/* Icon */}
                            <div className="text-4xl text-purple mb-6 group-hover:text-electric group-hover:scale-110 transition-all duration-500 group-hover:drop-shadow-[0_0_15px_var(--color-electric-glow)]">
                                {skill.icon}
                            </div>

                            <h3 className="text-xl font-bold font-[var(--font-heading)] mb-4">{skill.title}</h3>

                            <ul className="text-muted mb-6 space-y-1">
                                {skill.items.map(item => (
                                    <li key={item} className="text-sm">{item}</li>
                                ))}
                            </ul>

                            {/* Progress bar */}
                            <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                                <motion.div
                                    className="h-full rounded bg-gradient-to-r from-purple to-electric"
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                    style={{ transformOrigin: 'left', width: `${skill.level}%` }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
