import { motion } from 'framer-motion'

const experiences = [
    {
        date: '2024 – 2025',
        title: 'Avionics Head',
        org: 'Space Club, RIT',
        desc: 'Built the full avionics system including flight computer coding, sensors, telemetry, and deployment logic. Conducted hands-on testing and calibration before launch to ensure smooth flight performance and accurate data collection.',
    },
    {
        date: '2023 – 2024',
        title: 'Avionics Subsystem Member',
        org: 'Space Club, RIT',
        desc: 'Learned how rocket electronics work by doing power calculations, coding, and understanding the avionics system step by step. Developed understanding of avionics software, power management, system behavior, and the role of programming in mission reliability.',
    },
    {
        date: '2023 – 2025',
        title: 'Rocketry Workshop Instructor',
        org: 'Cambridge University, Bangalore & GGU University, Andhra Pradesh',
        desc: 'Conducted two rocketry workshops with the team at Cambridge University, Bangalore and GGU University, Andhra Pradesh. Taught over 60+ students across both workshops, covering complete rocketry systems and practical fundamentals.',
    },
    {
        date: '2024 – 2025',
        title: 'Java Developer Intern',
        org: 'CODSOFT',
        desc: 'Completed a 1-month Java development internship, learning core concepts like OOP, data structures, and application building. Built and tested Java projects, improving problem-solving, coding style, and real-world development understanding.',
    },
]

export default function Experience() {
    return (
        <section id="experience" className="py-24 bg-dark">
            <div className="max-w-4xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Leadership & <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Experience</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-white/10" />

                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.title}
                            className="relative pl-16 mb-12 last:mb-0 group"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                        >
                            {/* Dot */}
                            <div className="absolute left-3 top-1 w-5 h-5 bg-dark border-2 border-electric rounded-full z-10 group-hover:bg-electric group-hover:shadow-[0_0_15px_var(--color-electric-glow)] transition-all duration-300" />

                            {/* Card */}
                            <div className="bg-card border border-border rounded-xl p-6 group-hover:border-electric group-hover:translate-x-2 group-hover:shadow-xl group-hover:shadow-black/30 transition-all duration-500">
                                <span className="text-sm text-purple font-semibold">{exp.date}</span>
                                <h3 className="text-xl font-bold font-[var(--font-heading)] mt-1 mb-1">{exp.title}</h3>
                                <p className="text-electric font-[var(--font-heading)] text-sm mb-3">{exp.org}</p>
                                <p className="text-muted text-sm leading-relaxed">{exp.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
