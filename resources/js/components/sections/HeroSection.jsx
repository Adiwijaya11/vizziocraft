import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function HeroSection({ videoUrl = '/videos/hero-bg.mp4' }) {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].hero;

    return (
        <section
            id="beranda"
            className="relative z-20 flex min-h-[100svh] items-center overflow-hidden bg-[#2b393b] pt-20 text-white md:pt-24"
        >
            {/* Auto-playing Looping Video Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#2b393b]">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                >
                    <source src={videoUrl} type="video/mp4" />
                </video>

                {/* Brand-tinted Scrim (#4F6466) */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#1f2a2b]/85 via-[#2f4042]/75 to-[#4F6466]/70"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                    <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {copy.title}
                    </h1>

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                        {copy.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Button as="a" href="#portofolio" variant="light" size="lg">
                            <span>{copy.primaryCta}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>

                        <Button as="a" href="#kontak" variant="outline-light" size="lg">
                            {copy.secondaryCta}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Subtle Scroll Cue */}
            <a
                href="#layanan"
                aria-label={copy.scrollLabel}
                className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 p-2 text-stone-200 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
        </section>
    );
}
