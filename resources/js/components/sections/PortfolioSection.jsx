import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

const CARD_CONFIG = [
    {
        tiltClass: 'lg:-rotate-4 lg:-translate-x-4 lg:translate-y-1',
        tiltDeg: -4,
        depth: 16,
        dropDistance: 520,
        sideDistance: 460,
        sideDirection: -1,
        exitLift: 110,
        spinDirection: 1,
        enterStart: 0.78,
        enterEnd: 0.08,
        exitStart: 0.06,
        exitEnd: 0.95,
        floatDuration: '4.8s',
        floatDelay: '0s',
    },
    {
        tiltClass: 'lg:rotate-3 lg:translate-x-5 lg:translate-y-3',
        tiltDeg: 3,
        depth: -18,
        dropDistance: 620,
        sideDistance: 520,
        sideDirection: -1,
        exitLift: 135,
        spinDirection: -1,
        enterStart: 0.7,
        enterEnd: 0.05,
        exitStart: 0.1,
        exitEnd: 0.98,
        floatDuration: '5.6s',
        floatDelay: '-1.4s',
    },
    {
        tiltClass: 'lg:rotate-4 lg:translate-x-4 lg:translate-y-1',
        tiltDeg: 4,
        depth: -15,
        dropDistance: 560,
        sideDistance: 460,
        sideDirection: 1,
        exitLift: 120,
        spinDirection: 1,
        enterStart: 0.62,
        enterEnd: 0.02,
        exitStart: 0.14,
        exitEnd: 1.0,
        floatDuration: '5.2s',
        floatDelay: '-2.6s',
    },
    {
        tiltClass: 'lg:-rotate-3 lg:-translate-x-5 lg:translate-y-3',
        tiltDeg: -3,
        depth: 20,
        dropDistance: 660,
        sideDistance: 520,
        sideDirection: 1,
        exitLift: 150,
        spinDirection: -1,
        enterStart: 0.54,
        enterEnd: 0.0,
        exitStart: 0.18,
        exitEnd: 1.0,
        floatDuration: '6s',
        floatDelay: '-0.8s',
    },
];

function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const ENTER_BASE_DELAY_MS = 240;
const ENTER_STAGGER_MS = 180;
const ENTER_DURATION_MS = 1650;

function FlippingPortfolioCard({ item, flipDeg, tiltZ, isOpening }) {
    const isFlipping = Math.abs(flipDeg) > 0.1 || Math.abs(tiltZ) > 0.1 || isOpening;

    return (
        <div className={`relative w-full ${isFlipping ? '[perspective:1400px]' : ''}`}>
            <div
                style={
                    isFlipping
                        ? { transform: `rotateY(${flipDeg}deg) rotateZ(${tiltZ}deg)` }
                        : undefined
                }
                className={`relative w-full ${
                    isFlipping ? 'will-change-transform [transform-style:preserve-3d]' : ''
                } ${isOpening ? 'transition-transform duration-300 ease-out' : ''}`}
            >
                {/* FRONT FACE (0deg: Clean gallery frame with crisp full screenshot) */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-stone-200/90 bg-white shadow-xl dark:border-stone-700/80 dark:bg-[#1e2627] [backface-visibility:hidden]">
                    {/* Unobstructed Full Screenshot Area (Zero Cropping, Crisp Rendering) */}
                    <div className="relative w-full overflow-hidden bg-white dark:bg-[#1e2627]">
                        {item.image ? (
                            <img
                                src={item.image}
                                alt={item.title}
                                decoding="async"
                                className="block h-auto max-h-[14svh] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] sm:max-h-[18svh] lg:max-h-[21svh]"
                            />
                        ) : (
                            <div
                                className={`relative aspect-[16/9] max-h-[14svh] w-full overflow-hidden bg-gradient-to-br sm:max-h-[18svh] lg:max-h-[21svh] ${item.theme}`}
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                                        backgroundSize: '24px 24px',
                                    }}
                                />
                                <div className="relative z-10 flex h-full flex-col justify-center px-5">
                                    <div className="space-y-2 rounded-lg border border-white/15 bg-white/10 p-3 backdrop-blur-xs">
                                        <div
                                            className="h-2 w-2/3 rounded-full opacity-85"
                                            style={{ backgroundColor: item.accent }}
                                        />
                                        <div className="h-1.5 w-1/2 rounded-full bg-white/35" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Clean Minimal Caption Strip Below Image */}
                    <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-2 dark:bg-[#1e2627] sm:px-3.5 sm:py-2.5">
                        <div className="min-w-0">
                            <h3 className="truncate text-xs font-semibold tracking-tight text-stone-900 dark:text-stone-100 sm:text-sm">
                                {item.title}
                            </h3>
                            <p className="truncate text-[10px] font-medium text-stone-500 dark:text-stone-400 sm:text-[11px]">
                                {item.category} &bull; {item.year}
                            </p>
                        </div>
                        <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brand-200 sm:h-4 sm:w-4"
                            aria-hidden="true"
                        />
                    </div>
                </div>

                {/* BACK FACE (180deg: Seen briefly while spinning in during scroll) */}
                <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border border-stone-300/80 bg-white p-4 text-stone-900 shadow-lg dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-100 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-stone-400">
                        <span className="font-mono text-brand dark:text-brand-200">{item.id}</span>
                        <span>{item.year}</span>
                    </div>

                    <div className="my-auto">
                        <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-700 dark:bg-brand/25 dark:text-brand-100">
                            {item.category}
                        </span>
                        <h3 className="mt-2 text-base font-bold leading-snug tracking-tight text-stone-900 dark:text-white sm:text-lg">
                            {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{item.client}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-stone-100 pt-2.5 text-[11px] font-medium text-stone-400 dark:border-stone-800">
                        <span>Vizziocraft</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-brand dark:text-brand-200" aria-hidden="true" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function PortfolioSection({ portfolioUrl = '/portofolio', onOpenPortfolioPage }) {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].portfolio;

    const sectionRef = useRef(null);
    const [smoothProgress, setSmoothProgress] = useState(0);
    const [sideBlend, setSideBlend] = useState(0);
    const [cardEnters, setCardEnters] = useState([1, 1, 1, 1]);
    const [hoveredId, setHoveredId] = useState(null);
    const [activeCard, setActiveCard] = useState(null); // { item, cx, cy, width, tiltDeg }
    const [modalPhase, setModalPhase] = useState('closed'); // 'closed' | 'start' | 'open' | 'closing'
    const modalCardRef = useRef(null);
    const closeFallbackRef = useRef(null);

    useEffect(() => {
        if (!activeCard) {
            return;
        }
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [activeCard]);

    useEffect(() => {
        return () => {
            if (closeFallbackRef.current) {
                clearTimeout(closeFallbackRef.current);
            }
        };
    }, []);

    const finishClose = () => {
        if (closeFallbackRef.current) {
            clearTimeout(closeFallbackRef.current);
            closeFallbackRef.current = null;
        }
        setActiveCard(null);
        setModalPhase('closed');
    };

    const handleCardClick = (item, tiltDeg, e) => {
        if (activeCard) {
            return;
        }
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const isDesktop = window.innerWidth >= 1024;
        const cardW = el.offsetWidth || rect.width;
        const cardH = el.offsetHeight || rect.height;
        const firstRect = {
            left: rect.left + rect.width / 2 - cardW / 2,
            top: rect.top + rect.height / 2 - cardH / 2,
            width: cardW,
            height: cardH,
        };

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const targetW = Math.min(vw * 0.92, 896);
        const targetH = isDesktop ? Math.min(vh * 0.82, 380) : Math.min(vh * 0.86, 540);
        const targetRect = {
            left: (vw - targetW) / 2,
            top: (vh - targetH) / 2,
            width: targetW,
            height: targetH,
        };

        setActiveCard({
            item,
            firstRect,
            targetRect,
            tiltDeg: isDesktop ? tiltDeg : 0,
        });
        setModalPhase('start');

        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                setModalPhase('open');
            });
        });
    };

    const handleCloseModal = () => {
        if (!activeCard || modalPhase === 'closing') {
            return;
        }
        setModalPhase('closing');
        closeFallbackRef.current = setTimeout(finishClose, 1050);
    };

    const handleModalTransitionEnd = (e) => {
        if (
            modalPhase === 'closing' &&
            e.target === modalCardRef.current &&
            e.propertyName === 'transform'
        ) {
            finishClose();
        }
    };

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setSmoothProgress(0);
            setCardEnters([0, 0, 0, 0]);
            return;
        }

        let targetProgress = 0;
        let currentProgress = 0;
        let targetSideBlend = 0;
        let currentSideBlend = 0;
        let lastScrollY = window.scrollY;
        let enterStartTime = null;
        let currentEnters = [1, 1, 1, 1];
        let rafId = null;

        const readTarget = () => {
            const el = sectionRef.current;
            if (!el) {
                return 0;
            }
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            return Math.max(-1, Math.min(1, rect.top / vh));
        };

        const checkEntryTrigger = (progress) => {
            const el = sectionRef.current;
            if (!el) {
                return;
            }
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || 1;

            // Reset when scrolled completely back above the section
            if (rect.top >= vh * 0.98) {
                enterStartTime = null;
                currentEnters = [1, 1, 1, 1];
                setCardEnters(currentEnters);
                return;
            }

            // Trigger calm delayed time-based entrance once section enters viewport
            if (enterStartTime === null && progress <= 0.72 && rect.bottom > vh * 0.25) {
                enterStartTime = performance.now();
            }
        };

        const tick = (now) => {
            const diff = targetProgress - currentProgress;
            const blendDiff = targetSideBlend - currentSideBlend;
            const damping = targetProgress < 0 ? 0.032 : 0.03;

            if (Math.abs(diff) < 0.0003) {
                currentProgress = targetProgress;
            } else {
                currentProgress += diff * damping;
            }

            if (Math.abs(blendDiff) < 0.001) {
                currentSideBlend = targetSideBlend;
            } else {
                currentSideBlend += blendDiff * 0.08;
            }

            let entersAnimating = false;
            if (enterStartTime !== null) {
                const nextEnters = currentEnters.map((_, idx) => {
                    const elapsed = now - enterStartTime - (ENTER_BASE_DELAY_MS + idx * ENTER_STAGGER_MS);
                    if (elapsed <= 0) {
                        entersAnimating = true;
                        return 1;
                    }
                    const t = clamp01(elapsed / ENTER_DURATION_MS);
                    if (t < 1) {
                        entersAnimating = true;
                    }
                    return 1 - easeInOutCubic(t);
                });
                currentEnters = nextEnters;
                setCardEnters(nextEnters);
            }

            setSmoothProgress(currentProgress);
            setSideBlend(currentSideBlend);

            const scrollSettled =
                Math.abs(targetProgress - currentProgress) < 0.0003 &&
                Math.abs(targetSideBlend - currentSideBlend) < 0.001;

            if (scrollSettled && !entersAnimating) {
                rafId = null;
                return;
            }

            rafId = window.requestAnimationFrame(tick);
        };

        const onScroll = () => {
            const y = window.scrollY;
            const dy = y - lastScrollY;
            lastScrollY = y;

            targetProgress = readTarget();
            checkEntryTrigger(targetProgress);

            if (dy > 0.5) {
                targetSideBlend = 0;
            } else if (dy < -0.5 && targetProgress > 0.02) {
                targetSideBlend = 1;
            }

            if (rafId === null) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        targetProgress = readTarget();
        currentProgress = targetProgress;
        setSmoothProgress(currentProgress);
        checkEntryTrigger(targetProgress);
        if (enterStartTime !== null) {
            rafId = window.requestAnimationFrame(tick);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, []);

    useEffect(() => {
        if (!activeCard) {
            return;
        }
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                handleCloseModal();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [activeCard]);

    const renderCard = (item, configIdx) => {
        const cfg = CARD_CONFIG[configIdx];
        const isHovered = hoveredId === item.id;
        const isActiveInModal = activeCard?.item.id === item.id;

        // Time-based calm entrance from top (never rushes even on fast scroll)
        const enterEased = cardEnters[configIdx] ?? 0;

        // Sideways return when scrolling back up toward Hero
        const rawSide = clamp01(
            (smoothProgress - cfg.enterEnd) / (cfg.enterStart - cfg.enterEnd)
        );
        const sideEased = easeInOutCubic(rawSide);

        // Exiting upward when scrolling down past section (smoothProgress < 0): drifts upward smoothly (no spin)
        const rawExit = clamp01(
            (-smoothProgress - cfg.exitStart) / (cfg.exitEnd - cfg.exitStart)
        );
        const exitEased = easeInOutCubic(rawExit);

        const tx = Number(
            (sideEased * cfg.sideDistance * cfg.sideDirection * sideBlend).toFixed(2)
        );
        const fallY = -enterEased * cfg.dropDistance;
        const exitLiftY = -exitEased * cfg.exitLift;
        // Full 360deg spin when entering from top; slides sideways cleanly when scrolling back up
        const flipDeg = enterEased * 360 * cfg.spinDirection;
        const tiltZ = enterEased * 10 * cfg.spinDirection;

        const ty = Number((fallY + exitLiftY).toFixed(2));
        const hasMotion = Math.abs(tx) > 0.2 || Math.abs(ty) > 0.2 || Math.abs(flipDeg) > 0.1;
        const enterOpacity = 1 - clamp01((enterEased - 0.25) / 0.47);
        const sideOpacity = 1 - clamp01((sideEased * sideBlend - 0.2) / 0.55);
        const exitOpacity = 1 - exitEased * 0.35;
        const cardOpacity = Math.min(enterOpacity, sideOpacity, exitOpacity);

        return (
            <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={(e) => handleCardClick(item, cfg.tiltDeg, e)}
                style={{
                    ...(hasMotion
                        ? {
                              transform: `translate3d(${tx}px, ${ty}px, 0)`,
                              opacity: cardOpacity,
                          }
                        : {}),
                    visibility: isActiveInModal ? 'hidden' : 'visible',
                }}
                className={`group relative w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 ${cfg.tiltClass} ${
                    isHovered ? 'z-30' : 'z-20'
                }`}
            >
                <div
                    style={{
                        '--float-duration': cfg.floatDuration,
                        '--float-delay': cfg.floatDelay,
                        animationPlayState: isActiveInModal ? 'paused' : 'running',
                    }}
                    className="animate-float-slow"
                >
                    <div
                        className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActiveInModal
                                ? ''
                                : 'group-hover:-translate-y-2 group-hover:scale-[1.04]'
                        }`}
                    >
                        <FlippingPortfolioCard item={item} flipDeg={flipDeg} tiltZ={tiltZ} isOpening={false} />
                    </div>
                </div>
            </button>
        );
    };

    return (
        <section
            ref={sectionRef}
            id="portofolio"
            className="relative z-10 flex h-[100svh] flex-col justify-between overflow-x-clip bg-[#f4f3ef] px-4 pb-4 pt-20 text-stone-900 transition-colors duration-300 dark:bg-[#181e1f] dark:text-stone-100 sm:px-6 sm:pb-6 lg:px-8 lg:pt-24"
        >
            {/* Top Editorial Metadata Bar */}
            <div className="relative z-30 mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 sm:text-xs">
                <span className="text-brand dark:text-brand-200">{copy.eyebrow} — (04)</span>
                <span>2025 — 2026</span>
            </div>

            {/* Center Stage: Unobstructed Giant Wordmark Flanked by Larger Floating 3D Cards */}
            <div className="relative mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-3 pt-4 sm:gap-4 sm:pt-6 lg:grid-cols-12 lg:gap-5 lg:pt-6">
                {/* Left Flank Cards */}
                <div className="order-2 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:order-1 lg:col-span-4 lg:mx-auto lg:w-full lg:max-w-[320px] lg:grid-cols-1 lg:gap-5 xl:max-w-[360px]">
                    {copy.items.slice(0, 2).map((item, idx) => renderCard(item, idx))}
                </div>

                {/* Center Editorial Heading & CTA */}
                <div className="order-1 select-none text-center lg:order-2 lg:col-span-4 lg:px-2">
                    <div className="text-4xl font-black uppercase leading-[0.88] tracking-tighter text-stone-900 dark:text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.75rem]">
                        {copy.headlineTop}
                    </div>
                    <div className="text-4xl font-black uppercase leading-[0.88] tracking-tighter text-brand dark:text-brand-200 sm:text-5xl lg:text-[3.5rem] xl:text-[4.75rem]">
                        {copy.headlineBottom}
                    </div>
                    <div className="mt-3 sm:mt-5 lg:mt-6">
                        <a
                            href={portfolioUrl}
                            onClick={(e) => {
                                if (onOpenPortfolioPage) {
                                    e.preventDefault();
                                    onOpenPortfolioPage();
                                }
                            }}
                            className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:px-6 sm:py-3 sm:text-sm"
                        >
                            <span>{copy.viewMore}</span>
                            <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
                                aria-hidden="true"
                            />
                        </a>
                    </div>
                </div>

                {/* Right Flank Cards */}
                <div className="order-3 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-4 lg:mx-auto lg:w-full lg:max-w-[320px] lg:grid-cols-1 lg:gap-5 xl:max-w-[360px]">
                    {copy.items.slice(2, 4).map((item, idx) => renderCard(item, idx + 2))}
                </div>
            </div>

            <div aria-hidden="true" className="h-1 shrink-0 sm:h-2" />

            {/* Continuous Clicked-Card Spin-to-Popup */}
            {activeCard &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="portfolio-modal-title"
                        onClick={handleCloseModal}
                        className={`fixed inset-0 z-50 transition-colors duration-1000 ease-out ${
                            modalPhase === 'open' ? 'bg-black/60 backdrop-blur-xs' : 'bg-black/0'
                        }`}
                    >
                    <div
                        ref={modalCardRef}
                        onTransitionEnd={handleModalTransitionEnd}
                        onClick={(e) => e.stopPropagation()}
                        style={
                            modalPhase === 'open'
                                ? {
                                      left: `${activeCard.targetRect.left}px`,
                                      top: `${activeCard.targetRect.top}px`,
                                      width: `${activeCard.targetRect.width}px`,
                                      height: `${activeCard.targetRect.height}px`,
                                      transform:
                                          'perspective(1400px) rotateY(360deg) rotateZ(0deg)',
                                  }
                                : {
                                      left: `${activeCard.firstRect.left}px`,
                                      top: `${activeCard.firstRect.top}px`,
                                      width: `${activeCard.firstRect.width}px`,
                                      height: `${activeCard.firstRect.height}px`,
                                      transform: `perspective(1400px) rotateY(0deg) rotateZ(${activeCard.tiltDeg}deg)`,
                                  }
                        }
                        className="fixed overflow-hidden rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-2xl transition-[left,top,width,height,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-100"
                    >
                        <div
                            className={`grid h-full grid-cols-1 ${
                                modalPhase === 'open' ? 'md:grid-cols-12' : ''
                            }`}
                        >
                            {/* Left: Screenshot / Visual Header */}
                            <div
                                className={`relative w-full overflow-hidden ${
                                    modalPhase === 'open'
                                        ? 'md:col-span-6 md:min-h-[340px]'
                                        : ''
                                } ${
                                    activeCard.item.image
                                        ? 'bg-stone-100'
                                        : `aspect-[16/9] md:aspect-auto bg-gradient-to-br ${activeCard.item.theme}`
                                }`}
                            >
                                {activeCard.item.image ? (
                                    <img
                                        src={activeCard.item.image}
                                        alt={activeCard.item.title}
                                        className="block h-full w-full object-cover object-top"
                                    />
                                ) : (
                                    <div className="flex h-full min-h-[180px] flex-col justify-center px-6">
                                        <div className="space-y-2.5 rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
                                            <div
                                                className="h-2.5 w-2/3 rounded-full opacity-85"
                                                style={{ backgroundColor: activeCard.item.accent }}
                                            />
                                            <div className="h-2 w-1/2 rounded-full bg-white/35" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right: Clean Card Details */}
                            <div
                                className={`flex flex-col justify-between transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    modalPhase === 'open'
                                        ? 'p-6 sm:p-8 md:col-span-6'
                                        : 'px-3.5 py-2.5'
                                }`}
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <span
                                                className={`inline-block rounded-full bg-brand-50 font-semibold text-brand-700 transition-all duration-700 dark:bg-brand/25 dark:text-brand-100 ${
                                                    modalPhase === 'open'
                                                        ? 'px-3 py-1 text-xs'
                                                        : 'px-2 py-0.5 text-[10px]'
                                                }`}
                                            >
                                                {activeCard.item.category} &bull; {activeCard.item.year}
                                            </span>
                                            <h3
                                                id="portfolio-modal-title"
                                                className={`font-bold tracking-tight text-stone-900 transition-all duration-700 dark:text-white ${
                                                    modalPhase === 'open'
                                                        ? 'mt-3 text-2xl'
                                                        : 'mt-1 text-sm'
                                                }`}
                                            >
                                                {activeCard.item.title}
                                            </h3>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleCloseModal}
                                            aria-label={copy.closeLabel}
                                            className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-opacity duration-300 hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white ${
                                                modalPhase === 'open'
                                                    ? 'opacity-100'
                                                    : 'pointer-events-none opacity-0'
                                            }`}
                                        >
                                            <X className="h-4 w-4" aria-hidden="true" />
                                        </button>
                                    </div>

                                    <div
                                        className={`overflow-hidden transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                            modalPhase === 'open'
                                                ? 'max-h-[360px] opacity-100'
                                                : 'max-h-0 opacity-0'
                                        }`}
                                    >
                                        <p className="mt-1 text-xs font-medium text-stone-500 dark:text-stone-400">
                                            {activeCard.item.client}
                                        </p>

                                        <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                            {activeCard.item.summary}
                                        </p>

                                        <div className="mt-5">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                {copy.deliverablesLabel}
                                            </p>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {activeCard.item.deliverables.map((d) => (
                                                    <span
                                                        key={d}
                                                        className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                                                    >
                                                        {d}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className={`overflow-hidden transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        modalPhase === 'open'
                                            ? 'mt-6 max-h-16 opacity-100'
                                            : 'mt-0 max-h-0 opacity-0'
                                    }`}
                                >
                                    <a
                                        href={activeCard.item.url || '#kontak'}
                                        target={activeCard.item.url ? '_blank' : undefined}
                                        rel={
                                            activeCard.item.url
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                        onClick={() => {
                                            if (!activeCard.item.url) {
                                                handleCloseModal();
                                            }
                                        }}
                                        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                    >
                                        <span>{copy.visitLabel}</span>
                                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>,
                    document.body
                )}
        </section>
    );
}
