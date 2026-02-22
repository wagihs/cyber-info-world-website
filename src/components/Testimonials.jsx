import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

const testimonials = [
    {
        name: 'David Osborn',
        role: 'Founder, davidosbornphotography.com',
        content: 'Cyber Info World transformed our IT infrastructure. Their AI consultancy saved us months of research and implementation time.',
        avatar: '👨‍💼'
    },
    {
        name: 'Mark Hunt',
        role: 'Enfield Council',
        content: 'The 24/7 monitoring and security updates from CW give us complete peace of mind. Truly enterprise-grade service.',
        avatar: '👩‍💻'
    },
    {
        name: 'James Baxter',
        role: 'Enfield Council',
        content: 'Strategic IT advisory at its best. They helped us build a technology roadmap that actually aligns with our business goals.',
        avatar: '👴'
    }
]

export default function Testimonials() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="testimonials" className="py-20 bg-transparent overflow-hidden" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        Client Testimonials
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Trusted by industry leaders to deliver exceptional digital experiences.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="glass p-10 rounded-2xl relative border border-white/10 hover:border-cyan-500/50 transition-colors group"
                        >
                            <div className="text-5xl mb-6">{item.avatar}</div>
                            <div className="text-cyan-400 mb-4 flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i}>⭐</span>
                                ))}
                            </div>
                            <p className="text-gray-300 italic mb-8 leading-relaxed text-lg">
                                "{item.content}"
                            </p>
                            <div>
                                <h4 className="text-white font-bold text-xl">{item.name}</h4>
                                <p className="text-cyan-400 text-sm mt-1">{item.role}</p>
                            </div>

                            {/* Decorative background glow */}
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
