import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
    {
        title: 'Managed IT & Cybersecurity',
        description: 'Comprehensive IT infrastructure management with advanced threat protection, 24/7 monitoring, and proactive security measures.',
        icon: '🛡️',
        features: ['24/7 Monitoring', 'Threat Detection', 'Compliance Management', 'Incident Response']
    },
    {
        title: 'AI Training & Consultancy',
        description: 'Expert-led AI training programs and strategic consultancy to help your team leverage artificial intelligence effectively.',
        icon: '🤖',
        features: ['Custom Training', 'AI Strategy', 'Implementation Support', 'Best Practices']
    },
    {
        title: 'Strategic IT Advisory',
        description: 'Strategic guidance to align your IT infrastructure with business objectives and drive digital transformation.',
        icon: '💡',
        features: ['IT Strategy', 'Digital Transformation', 'Technology Roadmap', 'Cost Optimization']
    },
    {
        title: 'Web Development',
        description: 'Modern, responsive web applications built with cutting-edge technologies to elevate your digital presence.',
        icon: '🌐',
        features: ['Custom Development', 'Responsive Design', 'E-commerce', 'API Integration']
    },
    {
        title: 'Cloud Solutions',
        description: 'Scalable cloud infrastructure and migration services to enhance flexibility and reduce operational costs.',
        icon: '☁️',
        features: ['Cloud Migration', 'Infrastructure as Code', 'Multi-Cloud', 'Cost Optimization']
    },
    {
        title: 'Data Analytics',
        description: 'Transform your data into actionable insights with advanced analytics and business intelligence solutions.',
        icon: '📊',
        features: ['Data Visualization', 'Predictive Analytics', 'BI Dashboards', 'Reporting']
    }
]

export default function Services() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="services" className="py-20 bg-gray-900" ref={ref}>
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
                            className="glass p-6 rounded-xl hover:bg-white/10 transition-all group hover:scale-105 duration-300"
                        >
                            <div className="text-5xl mb-4">{service.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 mb-4">
                                {service.description}
                            </p>
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-gray-300">
                                        <span className="text-blue-400 mr-2">✓</span>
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
