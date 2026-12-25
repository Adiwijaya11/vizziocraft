import React, { createContext, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const LanguageContext = createContext(null);

const TITLES = {
    id: 'Vizziocraft — Jasa Pembuatan Website, Aplikasi Mobile & Sistem Bisnis',
    en: 'Vizziocraft — Web, Mobile App & Business System Studio',
};

export function LanguageProvider({ children, onNavigate }) {
    const [lang, setLang] = useState('id');
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
        }
        return 'light';
    });

    useEffect(() => {
        document.title = TITLES[lang] ?? TITLES.id;
    }, [lang]);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleLang = () => {
        setLang((prev) => (prev === 'id' ? 'en' : 'id'));
    };

    const toggleTheme = (event) => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (
            typeof document === 'undefined' ||
            !document.startViewTransition ||
            prefersReduced
        ) {
            setTheme(nextTheme);
            return;
        }

        const rect = event?.currentTarget?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
        const y = rect ? rect.top + rect.height / 2 : 40;
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
            flushSync(() => {
                document.documentElement.classList.toggle('dark', nextTheme === 'dark');
                setTheme(nextTheme);
            });
        });

        // Build 20 GPU-interpolated keyframes of a 48-point wavy liquid perimeter from (x, y)
        const steps = 20;
        const vertices = 48;
        const keyframes = [];

        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const eased = 1 - Math.pow(1 - t, 3);
            const baseR = eased * (endRadius + 90);
            const amp1 = Math.sin(t * Math.PI) * 68;
            const amp2 = Math.sin(t * Math.PI) * 32;
            const points = [];

            for (let v = 0; v < vertices; v++) {
                const angle = (v / vertices) * Math.PI * 2;
                const wave =
                    Math.sin(angle * 6 + t * 5.2) * amp1 +
                    Math.cos(angle * 4 - t * 3.8) * amp2;
                const r = Math.max(0, baseR + wave);
                const px = (x + Math.cos(angle) * r).toFixed(1);
                const py = (y + Math.sin(angle) * r).toFixed(1);
                points.push(`${px}px ${py}px`);
            }

            keyframes.push({ clipPath: `polygon(${points.join(', ')})` });
        }

        transition.ready.then(() => {
            document.documentElement.animate(keyframes, {
                duration: 1450,
                easing: 'linear',
                pseudoElement: '::view-transition-new(root)',
            });
        });
    };

    return (
        <LanguageContext.Provider
            value={{ lang, setLang, toggleLang, theme, toggleTheme, onNavigate }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
