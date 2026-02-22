export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-400 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                            <h3 className="text-white font-bold text-lg">Cyber Info World</h3>
                        </div>
                        <p className="text-sm">
                            Enterprise-grade IT & AI solutions for modern businesses.
                            Empowering organizations with cutting-edge technology and expertise.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                            <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
                            <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
                            <li><a href="https://cyberinfoworld.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">Website</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm">
                            <li>📞 <a href="tel:+447466444759" className="hover:text-blue-400 transition-colors">+44 7466 444 759</a></li>
                            <li>✉️ <a href="mailto:wagih@cyberinfoworld.com" className="hover:text-blue-400 transition-colors">wagih@cyberinfoworld.com</a></li>
                            <li>📍 Southgate, London, UK</li>
                            <li>🌐 <a href="https://cyberinfoworld.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">cyberinfoworld.com</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Cyber Info World. All rights reserved.</p>
                    <p className="mt-2">Registered in the United Kingdom | Owner: Wagih Saqqaw</p>
                </div>
            </div>
        </footer>
    )
}
