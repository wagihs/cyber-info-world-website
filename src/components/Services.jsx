import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
    {
        title: 'Managed IT & Cybersecurity',
        description: 'Comprehensive IT infrastructure management with advanced threat protection, 24/7 monitoring, proactive security measures, and compliance support.',
        icon: '🛡️',
        price: 'From £250/mo',
        features: ['24/7 Monitoring', 'Threat Detection', 'Compliance Management', 'Hardware-as-a-Service']
    },
    {
        title: 'AI Training & Consultancy',
        description: 'Expert-led AI training programs and strategic consultancy to help your team leverage artificial intelligence effectively and securely.',
        icon: '🤖',
        price: 'From £500',
        features: ['Custom Training', 'AI Strategy', 'AI for Cybersecurity', 'Implementation Support']
    },
    {
        title: 'Strategic IT Advisory',
        description: 'Fractional CTO/CISO services providing strategic IT and security guidance, technology roadmaps, and risk management.',
        icon: '💡',
        price: 'From £1,000/mo',
        features: ['IT Strategy', 'Digital Transformation', 'Technology Roadmap', 'Risk Management']
    },
    {
        title: 'Web Development',
        description: 'Modern, responsive web applications built with cutting-edge technologies to elevate your digital presence.',
        icon: '🌐',
        price: 'From £750',
        features: ['Custom Development', 'Responsive Design', 'E-commerce', 'IONOS Hosting']
    },
    {
        title: 'Data Center Maintenance',
        description: 'Enterprise-grade data center services including 24/7 infrastructure monitoring, hardware lifecycle support, and disaster recovery.',
        icon: '🏢',
        price: 'From £700/mo',
        features: ['24/7 Infrastructure Monitoring', 'Hardware Lifecycle Support', 'Network & Security Management', 'Backup & DR Planning']
    },
    {
        title: 'Compliance-as-a-Service',
        description: 'Specialized compliance support for regulated industries including GDPR audits, policy development, and ongoing monitoring.',
        icon: '📋',
        price: 'From £500',
        features: ['IT Compliance Audits', 'Policy Development', 'GDPR/HIPAA Support', 'Ongoing Monitoring']
    }
]

export default function Services() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="services" className="py-20 bg-transparent" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Our Services
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Comprehensive IT and AI solutions tailored to your business needs
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="p-8 rounded-xl transition-all group fluorescent-green-edge-animated cursor-pointer"
                        >
                            <div className="text-6xl mb-6">{service.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                                {service.title}
                            </h3>
                            <div className="mb-4">
                                <span className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-full text-cyan-300 font-semibold text-sm">
                                    {service.price}
                                </span>
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="space-y-3">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-gray-200">
                                        <span className="text-cyan-400 mr-3 text-lg">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
