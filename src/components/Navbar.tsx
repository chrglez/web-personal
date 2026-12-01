import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const Navbar = () => {
    const { t, lang, toggle } = useLang();
    const { theme, toggle: toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navItems = [
        { label: t.nav.projects, href: '#projects' },
        { label: t.nav.publications, href: '#publications' },
        { label: t.nav.teaching, href: '#teaching' },
        { label: t.nav.contact, href: '#contact' },
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-[#1a1b1e]/90 backdrop-blur-md shadow-sm border-b border-ulpgc-gray-10 dark:border-[#2e3033]' : 'bg-transparent'}`}>
            <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                <a href="#" className="font-heading font-bold text-ulpgc-gray-dark dark:text-[#e8eaed] tracking-tight">
                    Christian González
                    <span className="ml-2 text-xs font-normal text-ulpgc-blue dark:text-[#7fb2d0] border border-ulpgc-blue-10 dark:border-[#2a4a5e] bg-ulpgc-blue-10 dark:bg-[#1c3244] px-2 py-0.5 rounded-full">
                        ULPGC
                    </span>
                </a>

                <div className="flex items-center gap-6">
                    {/* Desktop nav */}
                    <div className="hidden md:flex gap-8">
                        {navItems.map(item => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="text-sm font-medium text-ulpgc-gray dark:text-[#b0b3b5] hover:text-ulpgc-blue dark:hover:text-[#7fb2d0] transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Theme toggle */}
                    <button
                        onClick={toggleTheme}
                        className="text-ulpgc-gray dark:text-[#b0b3b5] hover:text-ulpgc-blue dark:hover:text-[#7fb2d0] transition-colors"
                        title="Toggle dark mode"
                    >
                        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                    </button>

                    {/* Language toggle */}
                    <button
                        onClick={toggle}
                        className="text-xs font-bold tracking-widest text-ulpgc-gray dark:text-[#b0b3b5] border border-ulpgc-gray-20 dark:border-[#3a3d40] rounded-full px-2.5 py-1 hover:border-ulpgc-blue dark:hover:border-[#7fb2d0] hover:text-ulpgc-blue dark:hover:text-[#7fb2d0] transition-colors"
                        title="Switch language"
                    >
                        {lang === 'en' ? 'ES' : 'EN'}
                    </button>

                    {/* Mobile toggle */}
                    <button className="md:hidden text-ulpgc-gray-dark dark:text-[#e8eaed]" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-white dark:bg-[#1a1b1e] border-b border-ulpgc-gray-10 dark:border-[#2e3033] p-6 flex flex-col gap-6 shadow-xl">
                    {navItems.map(item => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-base font-medium text-ulpgc-gray-dark dark:text-[#e8eaed] hover:text-ulpgc-blue dark:hover:text-[#7fb2d0] transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};
