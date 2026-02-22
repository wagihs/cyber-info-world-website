import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            About Cyber Info World
                        </h2>
                        <p className="text-lg text-gray-300 mb-6">
                            Founded and led by <span className="text-blue-400 font-semibold">Wagih Saqqaw</span>,
                            Cyber Info World brings over <span className="text-purple-400 font-semibold">20 years of enterprise-grade expertise</span> in
                            IT infrastructure, cybersecurity, and artificial intelligence.
                        </p>
                        <p className="text-lg text-gray-300 mb-6">
                            We specialize in delivering comprehensive managed IT services, cutting-edge AI training,
                            and strategic IT advisory to businesses of all sizes. Our mission is to empower organizations
                            with the technology and knowledge they need to thrive in the digital age.
                        </p>
                        <p className="text-lg text-gray-300 mb-8">
                            Based in the <span className="text-cyan-400 font-semibold">United Kingdom</span>, we serve clients
                            across the UK and internationally, providing 24/7 support and proactive solutions that drive
                            business growth and operational excellence.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="glass p-6 rounded-lg neon-glow">
                                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">Enterprise</div>
                                <div className="text-gray-200">Grade Solutions</div>
                            </div>
                            <div className="glass p-6 rounded-lg neon-glow">
                                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">Certified</div>
                                <div className="text-gray-200">Professionals</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                        transition={{ duration: 0.8 }}
                        className="glass p-8 rounded-2xl"
                    >
                        <h3 className="text-2xl font-bold mb-6 text-white">Why Choose Us?</h3>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-2xl">
                                    🎯
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white mb-2">Proven Expertise</h4>
                                    <p className="text-gray-400">Two decades of experience in enterprise IT and emerging technologies</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-2xl">
                                    🚀
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white mb-2">Innovation First</h4>
                                    <p className="text-gray-400">Leveraging cutting-edge AI and cloud technologies for competitive advantage</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-2xl">
                                    🤝
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white mb-2">Client-Centric</h4>
                                    <p className="text-gray-400">Tailored solutions with 24/7 support and proactive monitoring</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center text-2xl">
                                    🔒
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white mb-2">Security Focused</h4>
                                    <p className="text-gray-400">Advanced cybersecurity measures and compliance management</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
