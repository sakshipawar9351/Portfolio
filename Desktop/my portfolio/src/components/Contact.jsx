import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from 'react-icons/fa'

/*
 *  Using FormSubmit.co — NO signup, NO API key needed!
 *
 *  IMPORTANT: The first time someone submits the form,
 *  you'll receive a CONFIRMATION email from FormSubmit.
 *  Click the link in that email to activate.
 *  After that, all future messages go straight to your inbox.
 */

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('idle')

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('sending')

        try {
            const response = await fetch('https://formsubmit.co/ajax/sakshipawar9351@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: `Portfolio Contact from ${formData.name}`,
                    _template: 'table',
                }),
            })

            const result = await response.json()

            if (result.success) {
                setStatus('success')
                setFormData({ name: '', email: '', message: '' })
            } else {
                setStatus('error')
            }
        } catch (error) {
            console.error('Form error:', error)
            setStatus('error')
        }

        setTimeout(() => setStatus('idle'), 4000)
    }

    const buttonText = {
        idle: 'Send Message',
        sending: 'Sending...',
        success: '✓ Message Sent!',
        error: '✕ Failed — Try Again',
    }

    return (
        <section id="contact" className="py-24 bg-navy">
            <div className="max-w-5xl mx-auto px-6">
                <motion.h2
                    className="text-4xl font-bold text-center mb-16 font-[var(--font-heading)]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Get In <span className="text-electric drop-shadow-[0_0_10px_var(--color-electric-glow)]">Touch</span>
                    <div className="w-16 h-1 bg-electric mx-auto mt-4 rounded" />
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder=" "
                                className="peer w-full bg-card border border-border rounded-lg px-4 pt-6 pb-2 text-white outline-none focus:border-electric transition-colors duration-300"
                            />
                            <label className="absolute left-4 top-4 text-muted text-sm transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-electric peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">
                                Name
                            </label>
                        </div>

                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder=" "
                                className="peer w-full bg-card border border-border rounded-lg px-4 pt-6 pb-2 text-white outline-none focus:border-electric transition-colors duration-300"
                            />
                            <label className="absolute left-4 top-4 text-muted text-sm transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-electric peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">
                                Email
                            </label>
                        </div>

                        <div className="relative">
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                placeholder=" "
                                className="peer w-full bg-card border border-border rounded-lg px-4 pt-6 pb-2 text-white outline-none focus:border-electric transition-colors duration-300 resize-none"
                            />
                            <label className="absolute left-4 top-4 text-muted text-sm transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-electric peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">
                                Message
                            </label>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={status === 'sending'}
                            className={`w-full py-3.5 border font-[var(--font-heading)] font-semibold uppercase tracking-wider rounded-lg cursor-pointer transition-all duration-300
                ${status === 'success' ? 'border-green-500 text-green-400' : status === 'error' ? 'border-red-500 text-red-400' : 'border-electric text-electric hover:bg-electric/20 hover:shadow-[0_0_25px_var(--color-electric-glow)]'}
                ${status === 'sending' ? 'opacity-60 cursor-not-allowed' : ''}
              `}
                            whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                            whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                        >
                            {buttonText[status]}
                        </motion.button>
                    </motion.form>

                    {/* Contact Info */}
                    <motion.div
                        className="flex flex-col justify-center space-y-6"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {[
                            { icon: <FaEnvelope />, label: 'Email', value: 'sakshipawar9351@gmail.com', href: 'mailto:sakshipawar9351@gmail.com' },
                            { icon: <FaPhone />, label: 'Phone', value: '+91 7387976051', href: 'tel:+917387976051' },
                            { icon: <FaLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/sakshi-pawar', href: 'https://www.linkedin.com/in/sakshi-pawar-4388b8287/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
                            { icon: <FaGithub />, label: 'GitHub', value: 'github.com/sakshi-pawar', href: 'https://github.com/sakshipawar9351' },
                        ].map((item, i) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 bg-card border border-border rounded-xl p-5 hover:border-electric hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20 transition-all duration-300 group"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                            >
                                <div className="text-2xl text-purple group-hover:text-electric transition-colors duration-300">
                                    {item.icon}
                                </div>
                                <div>
                                    <div className="text-xs text-muted uppercase tracking-wider">{item.label}</div>
                                    <div className="text-white text-sm font-medium">{item.value}</div>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
