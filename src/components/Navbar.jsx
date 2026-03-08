import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useTheme } from '../context/ThemeContext';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Atelier', href: '#hero' },
        { name: 'Protocol', href: '#protocol' },
        { name: 'Manifest', href: '#menu' },
        { name: 'Reviews', href: '#testimonials' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-[100] px-4 md:px-8 py-6 transition-all duration-700">
            <div
                className={cn(
                    "max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4 rounded-full transition-all duration-700",
                    isScrolled
                        ? "bg-[#14141A]/95 backdrop-blur-2xl border border-white/5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]"
                        : "bg-transparent"
                )}
            >
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <span className="text-brand-brown font-black text-2xl tracking-tighter uppercase whitespace-nowrap">
                        Johnny & Jugnu
                    </span>
                </div>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "font-bold uppercase text-xs xl:text-sm tracking-widest transition-all",
                                isScrolled
                                    ? "text-white/70 hover:text-primary"
                                    : "text-foreground/70 hover:text-brand-brown"
                            )}
                        >
                            {link.name}
                        </a>
                    ))}

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-foreground/5 transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button className="bg-brand-brown text-white dark:text-obsidian px-5 xl:px-6 py-2 rounded-full font-bold text-sm magnetic-btn transition-all whitespace-nowrap">
                        Book a table
                    </button>
                </div>

                {/* Mobile/Tablet Toggle */}
                <div className="flex items-center gap-4 lg:hidden">
                    <button onClick={toggleTheme} className="p-2 text-foreground">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        className="text-foreground p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 z-[60]">
                    <button
                        className="absolute top-10 right-10 text-foreground"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <X size={32} />
                    </button>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-4xl font-black text-foreground hover:text-primary uppercase tracking-tighter"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="bg-primary text-white dark:text-obsidian px-10 py-4 rounded-full font-black uppercase text-xl mt-4">
                        Book a table
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
