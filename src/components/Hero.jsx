import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-20 w-72 h-72 bg-cyber-purple rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-72 h-72 bg-cyber-blue rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
                <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyber-cyan rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="/logo.png"
                        alt="Cyber Info World Logo"
                        className="mx-auto mb-8 h-32 w-auto"
                    />

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Cyber Info World
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-4">
                        Enterprise-Grade IT & AI Solutions
                    </p>

                    <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
                        Empowering businesses with cutting-edge Managed IT Services, AI Training,
                        Cybersecurity, and Strategic IT Advisory
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#contact"
                            className="neon-button px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                        >
                            Get Started
                        </a>
                        <a
                            href="#services"
                            className="glass px-8 py-4 text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all"
                        >
                            Our Services
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <div className="glass p-6 rounded-xl">
                        <div className="text-4xl font-bold text-blue-400 mb-2">20+</div>
                        <div className="text-gray-300">Years Experience</div>
                    </div>
                    <div className="glass p-6 rounded-xl">
                        <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
                        <div className="text-gray-300">Support Available</div>
                    </div>
                    <div className="glass p-6 rounded-xl">
                        <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
                        <div className="text-gray-300">Client Satisfaction</div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
