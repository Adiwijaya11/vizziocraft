import React, { useState } from 'react';
import { ArrowLeft, Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { useLanguage } from '@/context/LanguageContext';
import { BRAND, TRANSLATIONS } from '@/data/navigation';

function ContactPageContent({ homeUrl = '/', onNavigate }) {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].contactPage;

    const [copied, setCopied] = useState(false);
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [selectedService, setSelectedService] = useState(copy.services[0]);
    const [selectedBudget, setSelectedBudget] = useState(copy.budgets[0]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(BRAND.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${BRAND.email}`;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !contact.trim() || !message.trim()) {
            setError(copy.form.errorRequired);
            return;
        }
        setError('');
        setSubmitted(true);
    };

    const handleReset = () => {
        setName('');
        setContact('');
        setMessage('');
        setSubmitted(false);
    };

    return (
        <>
            {/* Header Banner */}
            <section className="bg-brand pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
                        {copy.title}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                        {copy.subtitle}
                    </p>
                </div>
            </section>

            {/* Contact Info + Inquiry Form */}
            <section className="bg-stone-50 py-14 text-stone-900 transition-colors duration-300 dark:bg-[#121617] dark:text-stone-100 sm:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Left: Studio Contact Details */}
                        <div className="space-y-4 lg:col-span-5">
                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627]">
                                <div className="flex items-start gap-4">
                                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/25 dark:text-brand-100">
                                        <Mail className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                            {copy.info.emailLabel}
                                        </p>
                                        <a
                                            href={`mailto:${BRAND.email}`}
                                            className="mt-1 block truncate text-base font-semibold text-stone-900 hover:text-brand dark:text-white dark:hover:text-brand-200"
                                        >
                                            {BRAND.email}
                                        </a>
                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-brand transition-colors hover:text-brand-700 dark:text-brand-200 dark:hover:text-white"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                                                    <span className="text-emerald-600 dark:text-emerald-400">
                                                        {copy.info.copiedLabel}
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                                    <span>{copy.info.copyLabel}</span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627]">
                                <div className="flex items-start gap-4">
                                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/25 dark:text-brand-100">
                                        <Phone className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                            {copy.info.phoneLabel}
                                        </p>
                                        <a
                                            href={BRAND.phoneHref}
                                            className="mt-1 block text-base font-semibold text-stone-900 hover:text-brand dark:text-white dark:hover:text-brand-200"
                                        >
                                            {BRAND.phone}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627]">
                                <div className="flex items-start gap-4">
                                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/25 dark:text-brand-100">
                                        <MapPin className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                            {copy.info.locationLabel}
                                        </p>
                                        <p className="mt-1 text-base font-semibold text-stone-900 dark:text-white">
                                            {BRAND.location}
                                        </p>
                                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {copy.info.locationNote}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627]">
                                <div className="flex items-start gap-4">
                                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand dark:bg-brand/25 dark:text-brand-100">
                                        <Clock className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                            {copy.info.hoursLabel}
                                        </p>
                                        <p className="mt-1 text-base font-semibold text-stone-900 dark:text-white">
                                            {copy.info.hoursValue}
                                        </p>
                                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {copy.info.hoursNote}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Interactive Project Inquiry Form */}
                        <div className="lg:col-span-7">
                            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-700/80 dark:bg-[#1e2627] sm:p-8">
                                {submitted ? (
                                    <div className="py-10 text-center">
                                        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand dark:bg-brand/25 dark:text-brand-100">
                                            <Check className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <h2 className="mt-4 text-2xl font-bold text-stone-900 dark:text-white">
                                            {copy.form.successTitle}
                                        </h2>
                                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                            {copy.form.successDesc}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                        >
                                            {copy.form.sendAnother}
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                                        <div>
                                            <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white">
                                                {copy.form.heading}
                                            </h2>
                                            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                                {copy.form.subheading}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="contact-name"
                                                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300"
                                                >
                                                    {copy.form.nameLabel}
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder={copy.form.namePlaceholder}
                                                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#121617] dark:text-white dark:focus:border-brand-200"
                                                />
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="contact-channel"
                                                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300"
                                                >
                                                    {copy.form.contactLabel}
                                                </label>
                                                <input
                                                    id="contact-channel"
                                                    type="text"
                                                    value={contact}
                                                    onChange={(e) => setContact(e.target.value)}
                                                    placeholder={copy.form.contactPlaceholder}
                                                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#121617] dark:text-white dark:focus:border-brand-200"
                                                />
                                            </div>
                                        </div>

                                        {/* Service Chips */}
                                        <div>
                                            <span className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                                                {copy.form.serviceLabel}
                                            </span>
                                            <div className="mt-2.5 flex flex-wrap gap-2">
                                                {copy.services.map((srv) => {
                                                    const active = selectedService === srv;
                                                    return (
                                                        <button
                                                            key={srv}
                                                            type="button"
                                                            onClick={() => setSelectedService(srv)}
                                                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                                                                active
                                                                    ? 'bg-brand text-white shadow-xs'
                                                                    : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-brand/40 hover:text-stone-900 dark:border-stone-700 dark:bg-[#121617] dark:text-stone-300 dark:hover:text-white'
                                                            }`}
                                                        >
                                                            {srv}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Budget Chips */}
                                        <div>
                                            <span className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                                                {copy.form.budgetLabel}
                                            </span>
                                            <div className="mt-2.5 flex flex-wrap gap-2">
                                                {copy.budgets.map((b) => {
                                                    const active = selectedBudget === b;
                                                    return (
                                                        <button
                                                            key={b}
                                                            type="button"
                                                            onClick={() => setSelectedBudget(b)}
                                                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                                                                active
                                                                    ? 'bg-brand text-white shadow-xs'
                                                                    : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-brand/40 hover:text-stone-900 dark:border-stone-700 dark:bg-[#121617] dark:text-stone-300 dark:hover:text-white'
                                                            }`}
                                                        >
                                                            {b}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label
                                                htmlFor="contact-message"
                                                className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300"
                                            >
                                                {copy.form.messageLabel}
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                rows={4}
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                placeholder={copy.form.messagePlaceholder}
                                                className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#121617] dark:text-white dark:focus:border-brand-200"
                                            />
                                        </div>

                                        {error && (
                                            <p className="text-xs font-medium text-rose-500" role="alert">
                                                {error}
                                            </p>
                                        )}

                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                                            >
                                                <span>{copy.form.submitLabel}</span>
                                                <Send className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default function ContactPage({ homeUrl = '/', onNavigate }) {
    return (
        <MainLayout navAlwaysSolid={true}>
            <ContactPageContent homeUrl={homeUrl} onNavigate={onNavigate} />
        </MainLayout>
    );
}
