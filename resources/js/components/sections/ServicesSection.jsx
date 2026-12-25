import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Gauge, Palette, Smartphone } from 'lucide-react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

const ICONS = [Code2, Smartphone, Palette, Cpu, Gauge];

export default function ServicesSection() {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].services;
    const total = copy.items.length;

    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0); // 0 .. 1 across horizontal pan

    useEffect(() => {
        let target = 0;
        let current = 0;
        let rafId = null;
        let snapTimer = null;
        let isAutoSnapping = false;

        const computeProgress = () => {
            const el = sectionRef.current;
            if (!el) {
                return 0;
            }
            const rect = el.getBoundingClientRect();
            const scrollable = el.offsetHeight - window.innerHeight;
            if (scrollable <= 0) {
                return 0;
            }
            const scrolled = -rect.top;
            return Math.max(0, Math.min(1, scrolled / scrollable));
        };

        const isInsideSection = () => {
            const el = sectionRef.current;
            if (!el) {
                return false;
            }
            const rect = el.getBoundingClientRect();
            return rect.top <= 0 && rect.bottom >= window.innerHeight;
        };

        const snapToNearest = () => {
            if (!isInsideSection() || isAutoSnapping) {
                return;
            }
            const el = sectionRef.current;
            if (!el) {
                return;
            }
            const continuousIdx = target * (total - 1);
            const nearestIdx = Math.round(continuousIdx);
            if (Math.abs(continuousIdx - nearestIdx) < 0.03) {
                return;
            }

            const sectionTop = el.getBoundingClientRect().top + window.scrollY;
            const scrollable = el.offsetHeight - window.innerHeight;
            const targetY = sectionTop + (nearestIdx / (total - 1)) * scrollable;

            isAutoSnapping = true;
            window.scrollTo({ top: targetY, behavior: 'smooth' });
            setTimeout(() => {
                isAutoSnapping = false;
            }, 450);
        };

        const tick = () => {
            const diff = target - current;
            if (Math.abs(diff) < 0.0005) {
                current = target;
                setProgress(current);
                rafId = null;
                return;
            }
            current += diff * 0.12;
            setProgress(current);
            rafId = window.requestAnimationFrame(tick);
        };

        const onScroll = () => {
            target = computeProgress();
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                current = target;
                setProgress(current);
                return;
            }
            if (rafId === null) {
                rafId = window.requestAnimationFrame(tick);
            }

            if (snapTimer) {
                clearTimeout(snapTimer);
            }
            if (!isAutoSnapping) {
                snapTimer = setTimeout(snapToNearest, 180);
            }
        };

        target = computeProgress();
        current = target;
        setProgress(current);

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (snapTimer) {
                clearTimeout(snapTimer);
            }
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, [total]);

    const continuousIndex = progress * (total - 1);
    const activeIndex = Math.min(
        total - 1,
        Math.max(0, Math.round(continuousIndex))
    );

    const scrollToService = (index) => {
        const el = sectionRef.current;
        if (!el) {
            return;
        }
        const sectionTop = el.getBoundingClientRect().top + window.scrollY;
        const scrollable = el.offsetHeight - window.innerHeight;
        const targetY = sectionTop + (index / (total - 1)) * scrollable;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    return (
        <section
            ref={sectionRef}
            id="layanan"
            className="relative h-[260svh] bg-stone-50 text-stone-900 transition-colors duration-300 dark:bg-[#121617] dark:text-stone-100"
        >
            {/* Pinned Viewport */}
            <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pb-4 pt-20 sm:pb-8 sm:pt-24 lg:pb-10 lg:pt-28">
                {/* Pinned Header & Progress */}
                <div className="mx-auto w-full max-w-6xl shrink-0 px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-4">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand dark:text-brand-200 sm:text-xs">
                                {copy.eyebrow}
                            </p>
                            <h2 className="mt-1 text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:mt-1.5 sm:text-3xl lg:text-4xl">
                                {copy.title}
                            </h2>
                        </div>

                        {/* Interactive Step Counter */}
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            {copy.items.map((item, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={item.number}
                                        type="button"
                                        onClick={() => scrollToService(idx)}
                                        aria-label={`${item.number} ${item.title}`}
                                        className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-3 sm:text-xs ${
                                            isActive
                                                ? 'bg-brand text-white shadow-xs'
                                                : 'bg-stone-200/70 text-stone-600 hover:bg-stone-200 hover:text-stone-900 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                                        }`}
                                    >
                                        {item.number}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Horizontal Progress Bar */}
                    <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-stone-200/80 dark:bg-stone-800 sm:mt-4">
                        <div
                            className="h-full rounded-full bg-brand transition-[width] duration-75 ease-out"
                            style={{
                                width: `${((continuousIndex + 1) / total) * 100}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Pure Horizontal Panning Track */}
                <div className="relative my-auto flex w-full items-center overflow-hidden py-2 sm:py-4">
                    <div
                        style={{
                            transform: `translate3d(-${continuousIndex * 100}%, 0, 0)`,
                        }}
                        className="flex w-full will-change-transform"
                    >
                        {copy.items.map((item, idx) => {
                            const Icon = ICONS[idx] ?? Code2;
                            const delta = Math.abs(idx - continuousIndex);
                            const opacity = Math.max(0.25, 1 - delta * 0.65);

                            return (
                                <div
                                    key={item.number}
                                    style={{ opacity }}
                                    className="w-full shrink-0 px-4 transition-opacity duration-150 sm:px-6 lg:px-8"
                                >
                                    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12">
                                        {/* Left: Main Service Identity */}
                                        <div className="lg:col-span-7">
                                            <div className="inline-flex items-center gap-2.5 rounded-full border border-stone-200/90 bg-white px-3 py-1.5 shadow-2xs dark:border-stone-700/80 dark:bg-[#1e2627]">
                                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                                                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                                </span>
                                                <span className="font-mono text-xs font-bold tracking-wider text-brand dark:text-brand-200">
                                                    {item.number} / 0{total}
                                                </span>
                                            </div>

                                            <h3 className="mt-3.5 text-2xl font-bold tracking-tight text-stone-900 dark:text-white sm:mt-5 sm:text-4xl lg:text-5xl">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:mt-3.5 sm:text-base lg:text-lg">
                                                {item.description}
                                            </p>

                                            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                                                {item.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full bg-stone-200/60 px-3 py-1 text-[11px] font-medium text-stone-700 dark:bg-stone-800/80 dark:text-stone-300 sm:text-xs"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Right: Highlights Card */}
                                        <div className="lg:col-span-5">
                                            <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627] sm:p-7">
                                                <ul className="space-y-2.5 sm:space-y-3.5">
                                                    {item.highlights?.map((point) => (
                                                        <li
                                                            key={point}
                                                            className="flex items-start gap-2.5 text-xs text-stone-700 dark:text-stone-200 sm:gap-3 sm:text-sm lg:text-base"
                                                        >
                                                            <CheckCircle2
                                                                className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-brand-200 sm:h-5 sm:w-5"
                                                                aria-hidden="true"
                                                            />
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <div className="mt-5 pt-1 sm:mt-6">
                                                    <a
                                                        href="#kontak"
                                                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto sm:py-3 sm:text-sm"
                                                    >
                                                        <span>{copy.cta}</span>
                                                        <ArrowUpRight
                                                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
