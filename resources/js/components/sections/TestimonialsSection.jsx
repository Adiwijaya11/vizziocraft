import React from 'react';
import { Star } from 'lucide-react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

function ReviewCard({ item }) {
    return (
        <article className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-stone-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md dark:border-stone-700/80 dark:bg-[#1e2627]/90 dark:hover:border-brand-200/40 sm:w-[370px] sm:p-7">
            <div>
                <div className="flex items-center justify-between gap-2">
                    <div
                        className="flex items-center gap-0.5 text-amber-500"
                        aria-label="5 out of 5 stars"
                    >
                        {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                                key={idx}
                                className="h-3.5 w-3.5 fill-current"
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700 dark:bg-brand/25 dark:text-brand-100">
                        {item.project}
                    </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-stone-700 dark:text-stone-200 sm:text-[15px]">
                    &ldquo;{item.quote}&rdquo;
                </p>
            </div>

            <div className="mt-6 border-t border-stone-100 pt-4 dark:border-stone-800">
                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    {item.name}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {item.role}
                </p>
            </div>
        </article>
    );
}

export default function TestimonialsSection() {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].testimonials;

    return (
        <section
            id="ulasan"
            className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7f9f9] to-[#eef2f2] py-20 text-stone-900 transition-colors duration-300 dark:from-[#181e1f] dark:via-[#151b1c] dark:to-[#121617] dark:text-stone-100 sm:py-24"
        >
            {/* Subtle Ambient Glows & Dot Texture */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl dark:bg-brand/20"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-brand/12 blur-3xl dark:bg-brand/20"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(79, 100, 102, 0.22) 1px, transparent 1px)',
                    backgroundSize: '26px 26px',
                }}
            />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-200">
                        {copy.eyebrow}
                    </p>
                    <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-3xl lg:text-4xl">
                        {copy.title}
                    </h2>
                </div>
            </div>

            {/* Infinite Horizontal Reviews Marquee */}
            <div className="relative z-10 mt-10 sm:mt-12">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#f7f9f9] to-transparent dark:from-[#151b1c] sm:w-28"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#f7f9f9] to-transparent dark:from-[#151b1c] sm:w-28"
                />

                <div className="group flex overflow-hidden py-2">
                    <div className="animate-marquee-reviews flex w-max items-stretch gap-4 group-hover:[animation-play-state:paused] sm:gap-6">
                        {[...copy.items, ...copy.items].map((item, idx) => (
                            <ReviewCard key={`${item.name}-${idx}`} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
