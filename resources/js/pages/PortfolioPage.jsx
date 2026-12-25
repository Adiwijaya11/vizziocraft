import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/navigation';

const ITEMS_PER_PAGE = 15; // 3 columns x max 5 rows

function getPageNumbers(currentPage, totalPages) {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [1];
    if (currentPage > 3) {
        pages.push('...');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let p = start; p <= end; p++) {
        pages.push(p);
    }

    if (currentPage < totalPages - 2) {
        pages.push('...');
    }
    pages.push(totalPages);
    return pages;
}

const WAVE_POINTS = [
    { x: 0, freq: 0.75, amp: 130, shift: 0.0 },
    { x: 160, freq: 1.35, amp: 195, shift: 0.4 },
    { x: 320, freq: 0.9, amp: 95, shift: 0.9 },
    { x: 480, freq: 1.55, amp: 210, shift: 0.2 },
    { x: 640, freq: 1.1, amp: 115, shift: 0.7 },
    { x: 800, freq: 1.45, amp: 205, shift: 0.3 },
    { x: 960, freq: 0.85, amp: 100, shift: 1.1 },
    { x: 1120, freq: 1.6, amp: 215, shift: 0.5 },
    { x: 1280, freq: 1.05, amp: 125, shift: 0.8 },
    { x: 1440, freq: 0.8, amp: 150, shift: 0.1 },
];

function buildAbstractWavePath(eased) {
    const pts = WAVE_POINTS.map((p) => {
        const lift = Math.sin(eased * Math.PI * p.freq + p.shift) * p.amp * (1 - eased * 0.45);
        const y = Math.max(-10, 240 - eased * 250 - lift * eased);
        return { x: p.x, y: Number(y.toFixed(1)) };
    });

    let d = `M0,${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const midX = (p0.x + p1.x) / 2;
        d += ` C${midX},${p0.y} ${midX},${p1.y} ${p1.x},${p1.y}`;
    }
    return `${d} L1440,240 L0,240 Z`;
}

function PortfolioPageContent({ homeUrl = '/', onNavigate }) {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].portfolio;

    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    const [heroMotion, setHeroMotion] = useState({ lead: 0, trail: 0 });
    const heroRef = useRef(null);
    const gridTopRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        let target = 0;
        let lead = 0;
        let trail = 0;
        let rafId = null;

        const computeRatio = () => {
            const el = heroRef.current;
            if (!el) {
                return 0;
            }
            const h = el.offsetHeight || 320;
            const y = Math.max(0, window.scrollY);
            return Math.max(0, Math.min(1, y / h));
        };

        const tick = () => {
            const diffLead = target - lead;
            const diffTrail = lead - trail;

            if (Math.abs(diffLead) < 0.0004 && Math.abs(diffTrail) < 0.0004) {
                lead = target;
                trail = target;
                setHeroMotion({ lead, trail });
                rafId = null;
                return;
            }

            // Extra-slow viscous fluid damping for unhurried liquid absorption
            lead += diffLead * 0.015;
            trail += diffTrail * 0.012;
            setHeroMotion({ lead, trail });
            rafId = window.requestAnimationFrame(tick);
        };

        const onScroll = () => {
            target = computeRatio();
            if (rafId === null) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        target = computeRatio();
        lead = target;
        trail = target;
        setHeroMotion({ lead, trail });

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

    const easedLead = heroMotion.lead * heroMotion.lead * (3 - 2 * heroMotion.lead);
    const easedTrail = heroMotion.trail * heroMotion.trail * (3 - 2 * heroMotion.trail);

    const wavePath = useMemo(() => buildAbstractWavePath(easedLead), [easedLead]);

    const categories = useMemo(() => {
        const unique = Array.from(new Set(copy.items.map((item) => item.category)));
        return ['ALL', ...unique];
    }, [copy.items]);

    const filteredItems = useMemo(() => {
        if (selectedCategory === 'ALL') {
            return copy.items;
        }
        return copy.items.filter((item) => item.category === selectedCategory);
    }, [copy.items, selectedCategory]);

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);

    const paginatedItems = useMemo(() => {
        const start = (safePage - 1) * ITEMS_PER_PAGE;
        return filteredItems.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredItems, safePage]);

    const startIndex = filteredItems.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
    const endIndex = Math.min(safePage * ITEMS_PER_PAGE, filteredItems.length);
    const pageNumbers = useMemo(
        () => getPageNumbers(safePage, totalPages),
        [safePage, totalPages]
    );

    const handleCategoryChange = (cat) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages || page === safePage) {
            return;
        }
        setCurrentPage(page);
        if (gridTopRef.current) {
            const top = gridTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
    };

    return (
        <>
            {/* Brand Header Banner: Smoothly absorbed upward toward Navbar on scroll */}
            <section
                ref={heroRef}
                className="relative overflow-hidden bg-brand pb-24 pt-32 text-white sm:pb-28 sm:pt-36"
            >
                <div
                    style={{
                        transform: `translate3d(0, ${-easedTrail * 62}px, 0) scale(${1 - easedTrail * 0.08}, ${1 + easedTrail * 0.1})`,
                        opacity: Math.max(0, 1 - easedTrail * 1.2),
                    }}
                    className="relative z-10 mx-auto max-w-6xl px-4 will-change-transform sm:px-6 lg:px-8"
                >
                    <a
                        href={homeUrl}
                        onClick={(e) => {
                            if (onNavigate) {
                                e.preventDefault();
                                onNavigate('home', '');
                            }
                        }}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.backHome}</span>
                    </a>

                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                        {copy.pageTitle}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                        {copy.pageSubtitle}
                    </p>
                </div>

                {/* Single Unified Multi-Crest Abstract Liquid Wave (stops right at Navbar bottom edge) */}
                {easedLead > 0.002 && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-20 z-20">
                        <svg
                            viewBox="0 0 1440 240"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="h-full w-full"
                        >
                            <path d={wavePath} className="fill-[#fafaf9] dark:fill-[#121617]" />
                        </svg>
                    </div>
                )}
            </section>

            {/* Filter, 3x5 Grid & Pagination */}
            <section
                ref={gridTopRef}
                className="bg-stone-50 py-14 text-stone-900 transition-colors duration-300 dark:bg-[#121617] dark:text-stone-100 sm:py-20"
            >
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    {/* Filter Bar & Count */}
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => {
                                const isActive = selectedCategory === cat;
                                const label = cat === 'ALL' ? copy.allFilter : cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => handleCategoryChange(cat)}
                                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                                            isActive
                                                ? 'bg-brand text-white shadow-xs'
                                                : 'border border-stone-200 bg-white text-stone-600 hover:border-brand/40 hover:text-stone-900 dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-300 dark:hover:text-white'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>

                        <p className="shrink-0 text-xs font-medium text-stone-500 dark:text-stone-400">
                            {copy.showingLabel} {startIndex}&ndash;{endIndex} {copy.ofLabel}{' '}
                            {filteredItems.length} {copy.projectsLabel}
                        </p>
                    </div>

                    {/* 3 Columns Across x Max 5 Rows Down (15 cards/page) */}
                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {paginatedItems.map((item) => (
                            <article
                                key={item.id}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-stone-700/80 dark:bg-[#1e2627]"
                            >
                                <div
                                    className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${item.theme}`}
                                >
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className="flex h-full flex-col justify-center px-6">
                                            <div className="space-y-2 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                                                <div
                                                    className="h-2 w-2/3 rounded-full opacity-85"
                                                    style={{ backgroundColor: item.accent }}
                                                />
                                                <div className="h-1.5 w-1/2 rounded-full bg-white/35" />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col justify-between p-5">
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700 dark:bg-brand/25 dark:text-brand-100">
                                                {item.category} &bull; {item.year}
                                            </span>
                                            <span className="font-mono text-[11px] font-semibold text-stone-400">
                                                {item.id}
                                            </span>
                                        </div>

                                        <h2 className="mt-3 text-lg font-bold tracking-tight text-stone-900 dark:text-white">
                                            {item.title}
                                        </h2>
                                        <p className="mt-0.5 text-xs font-medium text-stone-500 dark:text-stone-400">
                                            {item.client}
                                        </p>
                                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                            {item.summary}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-1.5">
                                            {item.deliverables.map((d) => (
                                                <span
                                                    key={d}
                                                    className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                                                >
                                                    {d}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-5 border-t border-stone-100 pt-4 dark:border-stone-800">
                                        <a
                                            href={item.url || '#kontak'}
                                            target={item.url ? '_blank' : undefined}
                                            rel={item.url ? 'noopener noreferrer' : undefined}
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:underline dark:text-brand-200 dark:hover:text-white"
                                        >
                                            <span>{copy.visitLabel}</span>
                                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <nav
                            aria-label="Pagination"
                            className="mt-12 flex flex-wrap items-center justify-center gap-2"
                        >
                            <button
                                type="button"
                                onClick={() => handlePageChange(safePage - 1)}
                                disabled={safePage === 1}
                                aria-label={copy.prevPage}
                                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 transition-colors hover:border-brand/40 hover:text-brand disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-200 dark:hover:text-white"
                            >
                                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                <span className="hidden sm:inline">{copy.prevPage}</span>
                            </button>

                            {pageNumbers.map((pageNum, idx) =>
                                pageNum === '...' ? (
                                    <span
                                        key={`ellipsis-${idx}`}
                                        className="px-2 text-xs font-medium text-stone-400"
                                    >
                                        &hellip;
                                    </span>
                                ) : (
                                    <button
                                        key={pageNum}
                                        type="button"
                                        onClick={() => handlePageChange(pageNum)}
                                        aria-current={pageNum === safePage ? 'page' : undefined}
                                        className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                                            pageNum === safePage
                                                ? 'bg-brand text-white shadow-xs'
                                                : 'border border-stone-200 bg-white text-stone-700 hover:border-brand/40 hover:text-brand dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-200 dark:hover:text-white'
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                )
                            )}

                            <button
                                type="button"
                                onClick={() => handlePageChange(safePage + 1)}
                                disabled={safePage === totalPages}
                                aria-label={copy.nextPage}
                                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 transition-colors hover:border-brand/40 hover:text-brand disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-200 dark:hover:text-white"
                            >
                                <span className="hidden sm:inline">{copy.nextPage}</span>
                                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </nav>
                    )}

                    {/* Bottom CTA Strip */}
                    <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-7 dark:border-stone-700/80 dark:bg-[#1e2627] sm:flex-row sm:items-center sm:p-9">
                        <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-2xl">
                            {copy.ctaTitle}
                        </h2>
                        <a
                            href="#kontak"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                            <span>{copy.ctaButton}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}

export default function PortfolioPage({ homeUrl = '/', onNavigate }) {
    return (
        <MainLayout navAlwaysSolid={true} navLiquidEdge={true}>
            <PortfolioPageContent homeUrl={homeUrl} onNavigate={onNavigate} />
        </MainLayout>
    );
}
