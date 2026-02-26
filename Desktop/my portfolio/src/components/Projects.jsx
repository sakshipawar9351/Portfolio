import { motion } from 'framer-motion'

const projects = [
    {
        tag: 'Aerospace',
        title: 'Dhruva Rocket – Avionics Lead',
        desc: 'Worked on Dhruva rocket electronics — setting up sensors and code, testing the system, and supporting a safe flight to 1,258 m with correct data logging and successful recovery.',
        tech: ['Embedded C++', 'Sensors', 'Telemetry', 'Flight Logic'],
    },
    {
        tag: 'Aerospace',
        title: 'Aarambh Rocket',
        desc: 'Helped with sensors and code for the Aarambh rocket, supporting smooth flight, correct data collection, and safe recovery at 410 m.',
        tech: ['Calibration', 'Embedded C++', 'Testing'],
    },
    {
        tag: 'Healthcare Tech',
        title: 'CareConnect Platform',
        desc: 'Designed and developed the CareConnect website with role-based access for doctors and patients. Implemented appointment booking, notifications, and secure storage of patient history and data.',
        tech: ['Java', 'MySQL', 'Full-Stack', 'Auth'],
    },
    {
        tag: 'Embedded Systems',
        title: 'Medicine Vending Machine',
        desc: 'Developed a prototype of an automatic medicine vending machine at RIT Hackathon, aimed at improving accessibility and efficiency in medical dispensing. Designed hardware control logic and dispense mechanism.',
        tech: ['Embedded C', 'Arduino', 'Hardware', 'Automation'],
    },
    {
        tag: 'Web App',
        title: 'Weather Forecast App',
        desc: 'Real-time weather application with city search, current conditions (temperature, humidity, wind speed), hourly forecast, and 3-day forecast. Built with a live weather API integration and a clean, responsive UI.',
        tech: ['HTML/CSS', 'JavaScript', 'Weather API'],
    },
    {
        tag: 'Web App',
        title: 'MessTracker',
        desc: 'Student mess comparison platform with user-friendly responsive interface. Allows students to compare menus and pricing across different facilities.',
        tech: ['Node.js', 'HTML/CSS', 'JavaScript'],
    },
]

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-navy">
            <div className="max-w-6xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Featured <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Innovations</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            className="relative bg-card border border-border rounded-2xl overflow-hidden group hover:border-electric hover:shadow-2xl hover:shadow-black/40 transition-all duration-500 hover:-translate-y-4 hover:scale-[1.03]"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.12 }}
                        >
                            {/* Glow overlay */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(125,42,232,0.15),transparent_60%)] group-hover:bg-[radial-gradient(circle_at_top_right,_rgba(0,212,255,0.2),transparent_70%)] transition-all duration-500 z-0" />

                            <div className="relative z-10 p-8 flex flex-col min-h-[320px]">
                                <span className="self-start px-4 py-1.5 bg-electric/10 text-electric text-xs uppercase tracking-widest rounded-full mb-5 font-semibold">
                                    {project.tag}
                                </span>
                                <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-3">{project.title}</h3>
                                <p className="text-muted leading-relaxed flex-grow mb-6">{project.desc}</p>
                                <div className="flex flex-wrap gap-3 mt-auto">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-sm text-white/80 before:content-['•'] before:text-electric before:mr-1.5">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
