import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Spline Background */}
            <div className="absolute inset-0 z-0">
                <spline-viewer
                    url="https://prod.spline.design/EIFHBFnZLIOSpu48/scene.splinecode"
                    style={{ width: '100%', height: '100%' }}
                ></spline-viewer>
            </div>

            {/* Mesh Gradient Overlay (preserving original aesthetics) */}
            <div className="absolute inset-0 z-1 pointer-events-none mesh-gradient opacity-40"></div>

            {/* Grid Overlay (preserving original aesthetics) */}
            <div className="absolute inset-0 z-2 pointer-events-none bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

            {/* Animated background orbs */}
            <div className="absolute inset-0 opacity-20 z-3">
                <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center justify-between pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 text-left pointer-events-auto"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-10 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight drop-shadow-2xl">
                        Cyber Info World
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-lg leading-relaxed">
                        Next-generation IT solutions and AI strategic consultancy for the modern enterprise.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <a
                            href="#contact"
                            className="circular-glow px-10 py-5 bg-cyan-600/20 text-white rounded-lg font-semibold text-lg transition-all"
                        >
                            Get Started
                        </a>
                        <a
                            href="#services"
                            className="circular-glow px-10 py-5 bg-white/5 text-white rounded-lg font-semibold text-lg transition-all"
                        >
                            Our Services
                        </a>
                    </div>

                    <div className="mt-16 grid grid-cols-2 gap-8 max-w-sm">
                        <div className="glass p-6 rounded-xl text-center">
                            <div className="text-4xl font-bold text-cyan-400">100%</div>
                            <div className="text-gray-400 text-xs uppercase tracking-widest mt-1">Success</div>
                        </div>
                        <div className="glass p-6 rounded-xl text-center">
                            <div className="text-4xl font-bold text-blue-400">24/7</div>
                            <div className="text-gray-400 text-xs uppercase tracking-widest mt-1">Support</div>
                        </div>
                    </div>
                </motion.div>

                {/* Empty space for robot on the right/center */}
                <div className="md:w-1/2 h-full min-h-[400px]"></div>
            </div>

            {/* Floating Contact Button - Precisely positioned to cover "Built with Spline" badge */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute bottom-4 right-4 z-50 pointer-events-auto"
            >
                <a
                    href="#contact"
                    className="circular-glow px-5 py-3 bg-[#0a0a0a] text-white rounded-full font-bold shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2 border border-white/10 hover:scale-105 transition-all"
                >
                    <span className="text-lg">✉️</span> Contact Us
                </a>
            </motion.div>
        </section>
    )
}
