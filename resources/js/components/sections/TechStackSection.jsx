import React from 'react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

const TECH_ROW_1 = [
    { name: 'Laravel', role: 'Backend Framework', color: '#FF2D20' },
    { name: 'React', role: 'Frontend UI', color: '#087EA4' },
    { name: 'Next.js', role: 'Fullstack Web', color: '#171717' },
    { name: 'Tailwind CSS', role: 'Styling System', color: '#06B6D4' },
    { name: 'TypeScript', role: 'Type Safety', color: '#3178C6' },
    { name: 'Flutter', role: 'Mobile App', color: '#02569B' },
];

const TECH_ROW_2 = [
    { name: 'Node.js', role: 'Runtime & API', color: '#339933' },
    { name: 'PostgreSQL', role: 'Database', color: '#336791' },
    { name: 'MySQL', role: 'Relational DB', color: '#00758F' },
    { name: 'Docker', role: 'Deployment', color: '#2496ED' },
    { name: 'Cloudflare', role: 'Edge & Security', color: '#F38020' },
    { name: 'Figma', role: 'UI / UX Design', color: '#A259FF' },
];

function TechPill({ item }) {
    return (
        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-stone-200/90 bg-white px-5 py-3.5 shadow-2xs transition-colors duration-200 hover:border-brand/40 dark:border-stone-800 dark:bg-[#1a2021] dark:hover:border-brand-200/40">
            <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
            />
            <div className="flex items-baseline gap-2.5 whitespace-nowrap">
                <span className="text-sm font-semibold tracking-tight text-stone-900 dark:text-white sm:text-base">
                    {item.name}
                </span>
                <span className="text-xs font-medium text-stone-400 dark:text-stone-500">
                    {item.role}
                </span>
            </div>
        </div>
    );
}

function MarqueeRow({ items, direction = 'left' }) {
    const animClass =
        direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

    return (
        <div className="group flex overflow-hidden">
            <div
                className={`flex w-max items-center gap-3.5 group-hover:[animation-play-state:paused] sm:gap-4 ${animClass}`}
            >
                {[...items, ...items].map((item, idx) => (
                    <TechPill key={`${item.name}-${idx}`} item={item} />
                ))}
            </div>
        </div>
    );
}

export default function TechStackSection() {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].techStack;

    return (
        <section
            id="teknologi"
            className="overflow-hidden bg-[#f4f3ef] py-20 text-stone-900 transition-colors duration-300 dark:bg-[#121617] dark:text-stone-100 sm:py-24"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-200">
                        {copy.eyebrow}
                    </p>
                    <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-3xl lg:text-4xl">
                        {copy.title}
                    </h2>
                </div>
            </div>

            {/* Continuous Sideways Marquee with Soft Edge Fade */}
            <div className="relative mt-10 space-y-3.5 sm:mt-12 sm:space-y-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f4f3ef] to-transparent dark:from-[#121617] sm:w-28"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f4f3ef] to-transparent dark:from-[#121617] sm:w-28"
                />

                <MarqueeRow items={TECH_ROW_1} direction="left" />
                <MarqueeRow items={TECH_ROW_2} direction="right" />
            </div>
        </section>
    );
}
