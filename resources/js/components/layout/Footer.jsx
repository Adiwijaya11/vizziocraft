import React, { useState } from 'react';
import { ArrowUp, Check, Copy } from 'lucide-react';
import { BRAND, TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

function SocialIcon({ name }) {
    switch (name) {
        case 'Instagram':
            return (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.75" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
            );
        case 'LinkedIn':
            return (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.75" />
                    <path d="M8 11V16M8 8V8.01M12 16V11M12 13C12 11.8 12.9 11 14 11C15.1 11 16 11.8 16 13V16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );
        case 'GitHub':
            return (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M9 19C4.5 20.5 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 19 4.2 18.6 3.3C18.6 3.3 17.5 3 15 4.7C13.9 4.4 12.6 4.4 11.5 4.7C9 3 7.9 3.3 7.9 3.3C7.5 4.2 7.5 5.3 7.8 6.1C7 7 6.5 8.2 6.5 9.5C6.5 14.1 9.2 15.2 12 15.5C11.4 16.1 11.5 16.7 11.5 17.5V21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
            );
    }
}

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const { lang } = useLanguage();
    const t = TRANSLATIONS[lang];
    const fi = t.footerInteractive;

    const [copied, setCopied] = useState(false);
    const [email, setEmail] = useState('');
    const [formStatus, setFormStatus] = useState('idle');

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(BRAND.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${BRAND.email}`;
        }
    };

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setFormStatus('error');
            return;
        }
        setFormStatus('success');
        setEmail('');
    };

    const handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer id="kontak" className="bg-brand text-white/90">
            <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Brand & Minimal Contact */}
                    <div className="lg:col-span-5">
                        <a
                            href="#beranda"
                            onClick={(e) => {
                                e.preventDefault();
                                handleScrollToTop();
                            }}
                            className="inline-block text-2xl font-bold tracking-tight text-white transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            {BRAND.name}
                        </a>

                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
                            {t.tagline}
                        </p>

                        <div className="mt-6 flex flex-col gap-2 text-sm">
                            <div className="flex items-center gap-2.5">
                                <a
                                    href={`mailto:${BRAND.email}`}
                                    className="text-white transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:underline"
                                >
                                    {BRAND.email}
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    aria-label={BRAND.email}
                                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:text-white"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
                                            <span className="text-emerald-200">{fi.copiedEmail}</span>
                                        </>
                                    ) : (
                                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    )}
                                </button>
                            </div>

                            <a
                                href={BRAND.phoneHref}
                                className="text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                            >
                                {BRAND.phone}
                            </a>

                            <span className="text-white/75">{BRAND.location}</span>
                        </div>

                        {/* Social Media Links */}
                        <div className="mt-6 flex items-center gap-2.5">
                            {BRAND.socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <SocialIcon name={social.name} />
                                </a>
                            ))}
                        </div>

                        {/* Minimal Inline Newsletter */}
                        <form onSubmit={handleNewsletterSubmit} noValidate className="mt-8 max-w-sm">
                            <label
                                htmlFor="footer-newsletter-email"
                                className="block text-xs font-semibold uppercase tracking-wider text-white/85"
                            >
                                {fi.newsletterTitle}
                            </label>
                            <div className="mt-2.5 flex items-center gap-2 border-b border-white/30 pb-1.5 transition-colors focus-within:border-white">
                                <input
                                    id="footer-newsletter-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (formStatus !== 'idle') {
                                            setFormStatus('idle');
                                        }
                                    }}
                                    placeholder={fi.newsletterPlaceholder}
                                    className="w-full bg-transparent py-1 text-sm text-white placeholder:text-white/60 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="shrink-0 cursor-pointer rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    {fi.newsletterButton}
                                </button>
                            </div>
                            {formStatus === 'error' && (
                                <p className="mt-2 text-xs text-rose-200" role="alert">
                                    {fi.newsletterError}
                                </p>
                            )}
                            {formStatus === 'success' && (
                                <p className="mt-2 text-xs text-emerald-200" role="status">
                                    {fi.newsletterSuccess}
                                </p>
                            )}
                        </form>
                    </div>

                    {/* Navigation Columns */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
                        {t.footerSections.map((section) => (
                            <div key={section.title}>
                                <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                                    {section.title}
                                </h2>
                                <ul className="mt-4 space-y-3">
                                    {section.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="text-sm text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Clean Bottom Bar */}
                <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
                    <p>
                        &copy; {currentYear} {BRAND.name}. {t.copyright}
                    </p>

                    <button
                        type="button"
                        onClick={handleScrollToTop}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                        <span>{fi.backToTop}</span>
                        <ArrowUp
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </button>
                </div>
            </div>
        </footer>
    );
}
