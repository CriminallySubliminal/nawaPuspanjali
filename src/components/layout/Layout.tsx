import { Link, Outlet } from 'react-router-dom';
import { Header } from './Header';
import { motion } from 'framer-motion';
import MobileNav from './MobileNav';
import { ScrollToTop } from './ScrollToTop';
import { brands } from '../../data/catalog';
import companyLogo from '../../assets/images/logos/company_logo.png?w=300&format=webp';

/**
 * Layout component with premium header and footer.
 * Provides consistent structure and spacing for all pages.
 */
export function Layout() {
    return (
        <div className="min-h-screen bg-ivory relative overflow-hidden scroll-smooth">
            <ScrollToTop />
            <MobileNav
                items={[
                    { label: 'Home', link: '/', ariaLabel: 'Go to home' },
                    { label: 'Products', link: '/products', ariaLabel: 'Go to products' },
                    { label: 'About', link: '/#about', ariaLabel: 'Go to about' },
                    { label: 'Contact', link: '/contact', ariaLabel: 'Go to contact' }
                ]}
            />
            <Header />

            {/* Spacer for fixed header */}
            <div className="h-24" />

            <main className="max-w-7xl mx-auto px-8 lg:px-12 flex-1">
                <Outlet />
            </main>

            <footer className="mt-10 bg-charcoal text-white">
                <div className="max-w-7xl mx-auto px-8 lg:px-12 py-16 lg:py-20">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                        {/* Brand Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <img src={companyLogo} alt="Nawa Puspanjali Logo" className="h-14 w-auto object-contain" />
                                <div className="flex flex-col">
                                    <span lang="ne" className="text-2xl font-bold text-paper leading-tight">नव पुष्पाञ्जली</span>
                                    <span lang="ne" className="text-sm font-semibold text-gray-400 tracking-wide">कपी तथा स्टेशनरी उद्योग प्रा.लि.</span>
                                </div>
                            </div>
                            <p className="text-slate-text leading-relaxed max-w-sm text-sm lg:text-base">
                                Premium notebook manufacturing from Nepal, across the Pathsala,
                                Puspanjali, Bullet Plus, and Campus Ruff brands - crafted with
                                precision and purpose for students and professionals nationwide.
                            </p>
                        </motion.div>

                        {/* Brands Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                        >
                            <h3 className="text-lg font-semibold mb-8 text-white">Our Brands</h3>
                            <nav aria-label="Brands">
                                <ul className="space-y-4">
                                    {brands.map((brand) => (
                                        <li key={brand.slug}>
                                            <Link
                                                to={`/products?brand=${brand.slug}`}
                                                className="text-gray-300 hover:text-amber-400 transition-colors duration-300 relative group"
                                            >
                                                {brand.name}
                                                <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </motion.div>

                        {/* Links Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        >
                            <h3 className="text-lg font-semibold mb-8 text-white">Quick Links</h3>
                            <nav aria-label="Quick links">
                                <ul className="space-y-4">
                                    <li>
                                        <Link to="/" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 relative group">
                                            Home
                                            <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/products" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 relative group">
                                            All Products
                                            <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/#about" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 relative group">
                                            About Us
                                            <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/contact" className="text-gray-300 hover:text-amber-400 transition-colors duration-300 relative group">
                                            Contact
                                            <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                        </Link>
                                    </li>
                                </ul>
                            </nav>
                        </motion.div>

                        {/* Contact Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                        >
                            <h3 className="text-lg font-semibold mb-8 text-white">Get in Touch</h3>
                            <address className="not-italic space-y-4 text-gray-300">
                                <div className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>Jyamire, Chitwan, Nepal</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <a href="mailto:pushpanjalicopy@gmail.com" className="hover:text-amber-400 transition-colors duration-300 relative group">
                                        pushpanjalicopy@gmail.com
                                        <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                </div>
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <a href="tel:+9779855057383" className="hover:text-amber-400 transition-colors duration-300 relative group">
                                        +977 9855057383
                                        <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                </div>
                            </address>
                        </motion.div>
                    </div>

                    {/* Bottom Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                        className="mt-16 pt-8 border-t border-white/10"
                    >
                        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
                            <p className="text-sm text-gray-400 text-center lg:text-left">
                                &copy; {new Date().getFullYear()} Nawa Puspanjali Copy Tatha Stationery Udhyog Pvt. Ltd. All rights reserved.
                            </p>
                            <div className="flex gap-6 text-sm">
                                <Link to="/privacy" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 relative group">
                                    Privacy Policy
                                    <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                                <Link to="/terms" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 relative group">
                                    Terms of Service
                                    <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </footer>
        </div>
    );
}

export default Layout;
