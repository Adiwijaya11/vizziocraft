import React, { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND, TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

const NAV_WAVE_POINTS = [
    { x: 0, amp: 2 },
    { x: 240, amp: 16 },
    { x: 520, amp: 4 },
    { x: 820, amp: 18 },
    { x: 1120, amp: 5 },
    { x: 1320, amp: 14 },
    { x: 1440, amp: 3 },
];

function buildNavWavePath(energy) {
    const pts = NAV_WAVE_POINTS.map((p) => ({
        x: p.x,
        y: Number((p.amp * energy).toFixed(1)),
    }));
    let d = `M0,0 L1440,0 L1440,${pts[pts.length - 1].y}`;
    for (let i = pts.length - 1; i > 0; i--) {
        const p0 = pts[i];
        const p1 = pts[i - 1];
        const midX = (p0.x + p1.x) / 2;
        d += ` C${midX},${p0.y} ${midX},${p1.y} ${p1.x},${p1.y}`;
    }
    return `${d} Z`;
}

export default function Navbar({
    scrollThreshold = 24,
    alwaysSolid = false,
    enableLiquidEdge = false,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeHref, setActiveHref] = useState('#beranda');
    const [scrolled, setScrolled] = useState(false);
    const [waveEnergy, setWaveEnergy] = useState(0);
    const [rippleKey, setRippleKey] = useState(0);
    const { lang, setLang, theme, toggleTheme, onNavigate } = useLanguage();

    const handleThemeClick = (e) => {
        setRippleKey((k) => k + 1);
        toggleTheme(e);
    };

    const navLinks = TRANSLATIONS[lang].navLinks;

    useEffect(() => {
        let rafId = null;

        const updateOnScroll = () => {
            rafId = null;
            const y = window.scrollY;
            setScrolled(y > scrollThreshold);

            const path = window.location.pathname;
            if (path.endsWith('/kontak')) {
                setActiveHref('/kontak');
                return;
            }
            if (path.endsWith('/portofolio')) {
                setActiveHref('/portofolio');
                return;
            }

            // Scroll-spy: detect which section is currently in view
            const checkPoint = y + window.innerHeight * 0.35;
            let currentId = '#beranda';

            for (const link of navLinks) {
                if (!link.href || !link.href.startsWith('#')) {
                    continue;
                }
                const target = document.querySelector(link.href);
                if (target) {
                    const top = target.getBoundingClientRect().top + y;
                    if (checkPoint >= top) {
                        currentId = link.href;
                    }
                }
            }

            // If scrolled near the very bottom, highlight #kontak (Footer)
            if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
                const kontakEl = document.querySelector('#kontak');
                if (kontakEl) {
                    currentId = '#kontak';
                }
            }

            setActiveHref(currentId);
        };

        const onScroll = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(updateOnScroll);
            }
        };

        updateOnScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, [navLinks, scrollThreshold]);

    useEffect(() => {
        if (!enableLiquidEdge || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        let current = 0;
        let target = 0;
        let rafId = null;

        const computeEnergy = () => {
            // Bell curve: ripples as hero finishes absorbing (around 120..360px), then settles smoothly back to 0
            const y = window.scrollY;
            if (y <= 10 || y >= 480) {
                return 0;
            }
            const t = Math.max(0, Math.min(1, (y - 10) / 470));
            return Math.sin(t * Math.PI);
        };

        const tick = () => {
            const diff = target - current;
            if (Math.abs(diff) < 0.001) {
                current = target;
                setWaveEnergy(current);
                rafId = null;
                return;
            }
            current += diff * 0.05;
            setWaveEnergy(current);
            rafId = window.requestAnimationFrame(tick);
        };

        const onScroll = () => {
            target = computeEnergy();
            if (rafId === null) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, [enableLiquidEdge]);

    const handleLinkClick = (e, link) => {
        const href = typeof link === 'string' ? link : link.href;
        const page = typeof link === 'string' ? null : link.page;

        if (page && onNavigate) {
            e.preventDefault();
            setActiveHref(href);
            setMobileOpen(false);
            onNavigate(page, '');
            return;
        }

        const target = href.startsWith('#') ? document.querySelector(href) : null;
        if (target) {
            e.preventDefault();
            setActiveHref(href);
            setMobileOpen(false);
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }

        // On sub-pages (e.g. /portofolio, /kontak), navigate back to home section with loader
        if (onNavigate && href.startsWith('#')) {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('home', href);
            return;
        }
        const homeUrl = document.getElementById('app')?.dataset.homeUrl || '/';
        window.location.href = `${homeUrl}${href}`;
    };

    const isSolid = alwaysSolid || scrolled || mobileOpen;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
                isSolid ? 'bg-brand' : 'bg-transparent'
            }`}
        >
            <div
                className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 ease-out sm:px-6 lg:px-8 ${
                    isSolid ? 'h-20' : 'h-20 md:h-24'
                }`}
            >
                {/* Text-only Brand */}
                <a
                    href="#beranda"
                    onClick={(e) => handleLinkClick(e, '#beranda')}
                    className="group relative rounded-md px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
                >
                    <span className="inline-block text-xl font-bold tracking-tight text-white transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:tracking-normal sm:text-2xl">
                        {BRAND.name}
                    </span>
                </a>

                {/* Desktop Navigation: Scroll-spy active + underline-only hover */}
                <nav
                    aria-label={lang === 'id' ? 'Navigasi utama' : 'Main navigation'}
                    className="hidden items-center gap-7 md:flex"
                >
                    {navLinks.map((link) => {
                        const isActive = activeHref === link.href;
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleLinkClick(e, link)}
                                className={`group relative py-2 text-[15px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-white/75 hover:-translate-y-0.5 hover:text-white'
                                }`}
                            >
                                <span>{link.label}</span>
                                <span
                                    aria-hidden="true"
                                    className={`absolute inset-x-0 bottom-0.5 h-0.5 origin-left rounded-full bg-white transition-transform duration-300 ease-out ${
                                        isActive
                                            ? 'scale-x-100 opacity-100'
                                            : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90'
                                    }`}
                                />
                            </a>
                        );
                    })}
                </nav>

                {/* Desktop Actions: Dark Mode Toggle + Language Switcher */}
                <div className="hidden items-center gap-2.5 md:flex">
                    <button
                        type="button"
                        onClick={handleThemeClick}
                        aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
                        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                        className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/90 backdrop-blur-xs transition-all duration-200 hover:bg-white/20 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        {rippleKey > 0 && (
                            <span
                                key={rippleKey}
                                aria-hidden="true"
                                className="animate-theme-ripple pointer-events-none absolute left-1/2 top-1/2 h-9 w-9 rounded-full border border-white/60 bg-white/20"
                            />
                        )}
                        {theme === 'dark' ? (
                            <Sun className="relative z-10 h-4 w-4 transition-transform duration-300" aria-hidden="true" />
                        ) : (
                            <Moon className="relative z-10 h-4 w-4 transition-transform duration-300" aria-hidden="true" />
                        )}
                    </button>

                    <div
                        role="group"
                        aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 p-1 backdrop-blur-xs transition-colors duration-200 hover:bg-white/15"
                    >
                        <Globe
                            className="ml-2 h-4 w-4 text-white/80 transition-transform duration-300 group-hover:rotate-12"
                            aria-hidden="true"
                        />
                        <div className="relative grid grid-cols-2 items-center">
                            <span
                                aria-hidden="true"
                                className={`absolute inset-y-0 left-0 w-1/2 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    lang === 'en' ? 'translate-x-full' : 'translate-x-0'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setLang('id')}
                                aria-pressed={lang === 'id'}
                                className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                    lang === 'id'
                                        ? 'text-brand-700'
                                        : 'text-white/85 hover:text-white'
                                }`}
                            >
                                ID
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang('en')}
                                aria-pressed={lang === 'en'}
                                className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                    lang === 'en'
                                        ? 'text-brand-700'
                                        : 'text-white/85 hover:text-white'
                                }`}
                            >
                                EN
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-navigation"
                    aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-200 hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
                >
                    <span
                        className={`transition-transform duration-300 ${
                            mobileOpen ? 'rotate-90' : 'rotate-0'
                        }`}
                    >
                        {mobileOpen ? (
                            <X className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        )}
                    </span>
                </button>
            </div>

            {/* Animated Mobile Drawer (borderless) */}
            <div
                id="mobile-navigation"
                className={`grid transition-all duration-300 ease-out md:hidden ${
                    mobileOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'pointer-events-none grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden bg-brand/95 backdrop-blur-md">
                    <div className="px-4 pb-6 pt-2">
                        <nav
                            aria-label={lang === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
                            className="flex flex-col gap-1"
                        >
                            {navLinks.map((link) => {
                                const isActive = activeHref === link.href;
                                return (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={(e) => handleLinkClick(e, link)}
                                        className={`group relative w-fit py-2.5 text-base font-medium transition-colors duration-200 ${
                                            isActive
                                                ? 'text-white'
                                                : 'text-white/80 hover:text-white'
                                        }`}
                                    >
                                        <span>{link.label}</span>
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-x-0 bottom-1 h-0.5 origin-left rounded-full bg-white transition-transform duration-300 ease-out ${
                                                isActive
                                                    ? 'scale-x-100 opacity-100'
                                                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90'
                                            }`}
                                        />
                                    </a>
                                );
                            })}
                        </nav>

                        {/* Mobile Theme & Language Switcher */}
                        <div className="mt-4 flex items-center gap-2.5 pt-2">
                            <button
                                type="button"
                                onClick={handleThemeClick}
                                aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
                                className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                {theme === 'dark' ? (
                                    <Sun className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                    <Moon className="h-4 w-4" aria-hidden="true" />
                                )}
                            </button>

                            <div
                                role="group"
                                aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 p-1"
                            >
                                <Globe
                                    className="ml-2 h-4 w-4 text-white/80"
                                    aria-hidden="true"
                                />
                                <div className="relative grid grid-cols-2 items-center">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute inset-y-0 left-0 w-1/2 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                            lang === 'en' ? 'translate-x-full' : 'translate-x-0'
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setLang('id')}
                                        aria-pressed={lang === 'id'}
                                        className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                                            lang === 'id'
                                                ? 'text-brand-700'
                                                : 'text-white/85 hover:text-white'
                                        }`}
                                    >
                                        ID
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLang('en')}
                                        aria-pressed={lang === 'en'}
                                        className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                                            lang === 'en'
                                                ? 'text-brand-700'
                                                : 'text-white/85 hover:text-white'
                                        }`}
                                    >
                                        EN
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Smooth Organic Liquid Wave on Navbar Bottom Edge */}
            {enableLiquidEdge && waveEnergy > 0.005 && (
                <svg
                    viewBox="0 0 1440 24"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-full -mt-px h-5 w-full"
                >
                    <path d={buildNavWavePath(waveEnergy)} fill="#4f6466" />
                </svg>
            )}
        </header>
    );
}
