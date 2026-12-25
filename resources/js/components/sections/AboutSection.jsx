import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutSection() {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].about;

    const [activeCard, setActiveCard] = useState(null); // { card, firstRect, targetRect }
    const [phase, setPhase] = useState('idle'); // 'idle' | 'start' | 'open' | 'closing'
    const heroRef = useRef(null);
    const closeTimerRef = useRef(null);

    const finishClose = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
        setActiveCard(null);
        setPhase('idle');
    };

    useEffect(() => {
        if (!activeCard) {
            return;
        }
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                handleClose();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [activeCard, phase]);

    useEffect(() => {
        return () => {
            if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
            }
        };
    }, []);

    const handleOpen = (card, e) => {
        if (activeCard) {
            return;
        }
        const firstRect = e.currentTarget.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const targetW = Math.min(vw * 0.92, 768);
        const targetH = Math.min(vh * 0.82, 420);
        const targetRect = {
            left: (vw - targetW) / 2,
            top: (vh - targetH) / 2,
            width: targetW,
            height: targetH,
        };

        setActiveCard({ card, firstRect, targetRect });
        setPhase('start');

        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                setPhase('open');
            });
        });
    };

    const handleClose = () => {
        if (!activeCard || phase === 'closing') {
            return;
        }
        setPhase('closing');
        closeTimerRef.current = setTimeout(finishClose, 520);
    };

    const handleTransitionEnd = (e) => {
        if (
            phase === 'closing' &&
            e.target === heroRef.current &&
            e.propertyName === 'width'
        ) {
            finishClose();
        }
    };

    const currentRect =
        activeCard && (phase === 'open' ? activeCard.targetRect : activeCard.firstRect);

    return (
        <section
            id="tentang"
            className="flex min-h-[100svh] items-center bg-white py-24 text-stone-900 transition-colors duration-300 dark:bg-[#181e1f] dark:text-stone-100"
        >
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Left: Clean Editorial Intro */}
                    <div className="lg:col-span-5">
                        <p className="text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-200">
                            {copy.eyebrow}
                        </p>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
                            {copy.title}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-300">
                            {copy.description}
                        </p>

                        <div className="mt-8">
                            <a
                                href="#kontak"
                                className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                            >
                                <span>{copy.cta}</span>
                                <ArrowUpRight
                                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        </div>
                    </div>

                    {/* Right: Clean Thumbnail Cards with Images (Shared Element Transition) */}
                    <div className="lg:col-span-7">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {copy.cards.map((card) => {
                                return (
                                    <button
                                        key={card.id}
                                        type="button"
                                        onClick={(e) => handleOpen(card, e)}
                                        className={`group relative flex aspect-[4/5] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${card.theme} p-5 text-left text-white shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
                                    >
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-gradient-to-t from-[#161e1f]/90 via-[#1b2425]/35 to-[#161e1f]/40"
                                        />

                                        <div className="relative z-10 flex items-center justify-between">
                                            <span className="font-mono text-xs font-semibold text-white/80">
                                                {card.id}
                                            </span>
                                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                                                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                            </span>
                                        </div>

                                        <div className="relative z-10">
                                            <span className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                                                {card.tag}
                                            </span>
                                            <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-white">
                                                {card.title}
                                            </h3>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="mt-3 text-right text-xs text-stone-400">
                            {copy.tapHint}
                        </p>
                    </div>
                </div>
            </div>

            {/* Shared Element Transition Overlay (Exact geometry match, zero blink) */}
            {activeCard && currentRect && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="about-hero-title"
                    onClick={handleClose}
                    className={`fixed inset-0 z-50 transition-colors duration-400 ${
                        phase === 'open' ? 'bg-black/60 backdrop-blur-xs' : 'bg-black/0'
                    }`}
                >
                    <div
                        ref={heroRef}
                        onTransitionEnd={handleTransitionEnd}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            left: `${currentRect.left}px`,
                            top: `${currentRect.top}px`,
                            width: `${currentRect.width}px`,
                            height: `${currentRect.height}px`,
                        }}
                        className={`fixed flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${activeCard.card.theme} text-white shadow-2xl transition-all duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            phase === 'open' ? 'p-7 sm:p-10' : 'p-5'
                        }`}
                    >
                        <img
                            src={activeCard.card.image}
                            alt={activeCard.card.title}
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div
                            aria-hidden="true"
                            className={`absolute inset-0 transition-opacity duration-400 ${
                                phase === 'open'
                                    ? 'bg-gradient-to-t from-[#141c1d]/95 via-[#1b2425]/75 to-[#161e1f]/65'
                                    : 'bg-gradient-to-t from-[#161e1f]/90 via-[#1b2425]/35 to-[#161e1f]/40'
                            }`}
                        />

                        {/* Top Row (matches thumbnail top row at rest, shows Close button when open) */}
                        <div className="relative z-10 flex items-center justify-between">
                            <span
                                className={`font-mono text-xs font-semibold text-white/80 ${
                                    phase === 'open'
                                        ? 'rounded-full border border-white/20 bg-white/10 px-3 py-1 uppercase tracking-wider text-white/90'
                                        : ''
                                }`}
                            >
                                {phase === 'open'
                                    ? `${activeCard.card.id} • ${activeCard.card.tag}`
                                    : activeCard.card.id}
                            </span>

                            {phase === 'open' ? (
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    aria-label={copy.closeLabel}
                                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                            ) : (
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
                                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                            )}
                        </div>

                        {/* Bottom Content (matches thumbnail bottom title at rest, expands cleanly when open) */}
                        <div className="relative z-10">
                            {phase !== 'open' && (
                                <span className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                                    {activeCard.card.tag}
                                </span>
                            )}
                            <h3
                                id="about-hero-title"
                                className={`font-bold tracking-tight text-white ${
                                    phase === 'open'
                                        ? 'text-2xl sm:text-4xl'
                                        : 'mt-1.5 text-lg leading-snug'
                                }`}
                            >
                                {activeCard.card.title}
                            </h3>

                            {phase === 'open' && (
                                <div className="mt-3">
                                    <p className="text-base font-medium text-white/85 sm:text-lg">
                                        {activeCard.card.subtitle}
                                    </p>
                                    <p className="mt-4 max-w-2xl border-t border-white/20 pt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                                        {activeCard.card.detail}
                                    </p>

                                    <div className="mt-6 flex justify-end">
                                        <a
                                            href="#kontak"
                                            onClick={handleClose}
                                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                        >
                                            <span>{copy.cta}</span>
                                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
