import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import companyLogo from '../../assets/images/logos/company_logo.png?w=300&format=webp';

/**
 * Sticky navbar. A single shared pill slides between nav links — because it
 * animates from its own previous position, the travel direction is always
 * correct without tracking hover order by hand.
 */
export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const prefersReducedMotion = useReducedMotion();
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/products', label: 'Products' },
        { path: '/#about', label: 'About' },
        { path: '/contact', label: 'Contact' }
    ];

    const activeIndex = navItems.findIndex(item => {
        if (item.path.includes('#')) {
            const [urlPath, urlHash] = item.path.split('#');
            return location.pathname === urlPath && location.hash === `#${urlHash}`;
        }
        if (item.path === '/') return location.pathname === '/' && !location.hash;
        return location.pathname.startsWith(item.path) ||
            (item.path === '/products' && location.pathname.startsWith('/notebooks/'));
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 w-full bg-paper transition-[padding,box-shadow] duration-300 ${isScrolled
                ? 'shadow-subtle py-3'
                : 'py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-8 lg:px-12 w-full">
                <div className="flex items-center justify-between">
                    {/* Logo / Company Name */}
                    <Link
                        to="/"
                        className="group flex items-center gap-4"
                    >
                        <motion.img
                            src={companyLogo}
                            alt="Nawa Puspanjali Logo"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="h-10 w-auto object-contain"
                        />
                        <div className="hidden sm:block">
                            <span className="block text-xl lg:text-xl font-sans font-extrabold text-ink tracking-tight leading-tight">Nawa Puspanjali</span>
                            <span className="block text-[10px] lg:text-xs text-graphite bg-transparent uppercase tracking-wider font-semibold">Copy Tatha Stationery Udhyog Pvt. Ltd.</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        className="hidden lg:flex items-center gap-1"
                        aria-label="Main navigation"
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        {navItems.map((item, idx) => {
                            const isActive = activeIndex === idx;
                            // The pill follows the pointer; with nothing hovered it rests
                            // on the current page.
                            const hasPill = hoveredIndex === null ? isActive : hoveredIndex === idx;

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onMouseEnter={() => setHoveredIndex(idx)}
                                    aria-current={isActive ? 'page' : undefined}
                                    className="relative rounded-[4px] px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                                >
                                    {hasPill && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 rounded-[4px] bg-surface"
                                            transition={
                                                prefersReducedMotion
                                                    ? { duration: 0 }
                                                    : { type: 'spring', stiffness: 420, damping: 36 }
                                            }
                                        />
                                    )}
                                    <span
                                        className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-crimson' : 'text-ink-light hover:text-ink'
                                            }`}
                                    >
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                </div>
            </div>
        </motion.header>
    );
}

export default Header;
