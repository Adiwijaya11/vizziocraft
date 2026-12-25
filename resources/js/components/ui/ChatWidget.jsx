import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { TRANSLATIONS } from '@/data/navigation';
import { useLanguage } from '@/context/LanguageContext';

function resolveReply(text, answers) {
    const q = text.toLowerCase();
    if (/layanan|service|web|mobile|app|ui|ux|bayar|qris|payment|fitur/.test(q)) {
        return answers.services;
    }
    if (/lama|waktu|durasi|timeline|long|minggu|week|harga|biaya|price/.test(q)) {
        return answers.timeline;
    }
    if (/portofolio|portfolio|karya|contoh|vizziostore|kundangan/.test(q)) {
        return answers.portfolio;
    }
    if (/konsultasi|hubungi|kontak|contact|email|consult|start|mulai/.test(q)) {
        return answers.contact;
    }
    return answers.fallback;
}

export default function ChatWidget() {
    const { lang } = useLanguage();
    const copy = TRANSLATIONS[lang].chatbot;

    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: copy.greeting },
    ]);

    const listRef = useRef(null);
    const timerRef = useRef(null);

    // Sync initial greeting when language changes and user hasn't chatted yet
    useEffect(() => {
        setMessages((prev) => {
            if (prev.length === 1 && prev[0].id === 1) {
                return [{ id: 1, sender: 'bot', text: copy.greeting }];
            }
            return prev;
        });
    }, [copy.greeting]);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [messages, isTyping, isOpen]);

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    const sendMessage = (rawText) => {
        const text = rawText.trim();
        if (!text || isTyping) {
            return;
        }

        const userMsg = { id: Date.now(), sender: 'user', text };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        const replyText = resolveReply(text, copy.answers);
        timerRef.current = setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { id: Date.now() + 1, sender: 'bot', text: replyText },
            ]);
            setIsTyping(false);
        }, 450);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(input);
    };

    return (
        <div className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
            {/* Chat Panel */}
            <div
                role="dialog"
                aria-label={copy.title}
                aria-hidden={!isOpen}
                className={`w-[min(90vw,360px)] origin-bottom-right overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-stone-700/80 dark:bg-[#1e2627] ${
                    isOpen
                        ? 'pointer-events-auto visible translate-y-0 scale-100 opacity-100'
                        : 'pointer-events-none invisible translate-y-3 scale-95 opacity-0'
                }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between bg-brand px-4 py-3.5 text-white">
                    <div>
                        <h2 className="text-sm font-semibold tracking-tight text-white">
                            {copy.title}
                        </h2>
                        <p className="text-[11px] text-white/75">{copy.subtitle}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label={copy.closeLabel}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>

                {/* Messages Area */}
                <div
                    ref={listRef}
                    className="flex h-72 flex-col gap-3 overflow-y-auto bg-stone-50 p-4 dark:bg-[#121617]"
                >
                    {messages.map((msg) => {
                        const isUser = msg.sender === 'user';
                        return (
                            <div
                                key={msg.id}
                                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                                        isUser
                                            ? 'rounded-br-sm bg-brand text-white'
                                            : 'rounded-bl-sm border border-stone-200 bg-white text-stone-700 dark:border-stone-700/80 dark:bg-[#1e2627] dark:text-stone-200'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        );
                    })}

                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-stone-200 bg-white px-3.5 py-2.5 dark:border-stone-700/80 dark:bg-[#1e2627]">
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/60 dark:bg-brand-200/70 [animation-delay:0ms]" />
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/60 dark:bg-brand-200/70 [animation-delay:150ms]" />
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/60 dark:bg-brand-200/70 [animation-delay:300ms]" />
                            </div>
                        </div>
                    )}

                    {/* Quick Topic Chips */}
                    {messages.length <= 2 && !isTyping && (
                        <div className="mt-1 flex flex-wrap gap-1.5">
                            {copy.quickReplies.map((q) => (
                                <button
                                    key={q}
                                    type="button"
                                    onClick={() => sendMessage(q)}
                                    className="cursor-pointer rounded-full border border-brand/25 bg-white px-3 py-1.5 text-[11px] font-medium text-brand-700 transition-colors hover:border-brand hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-brand-200/30 dark:bg-[#1e2627] dark:text-brand-100 dark:hover:border-brand-200 dark:hover:bg-brand/30"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Input Bar */}
                <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2 border-t border-stone-200 bg-white px-3 py-2.5 dark:border-stone-700/80 dark:bg-[#1e2627]"
                >
                    <label htmlFor="chat-widget-input" className="sr-only">
                        {copy.placeholder}
                    </label>
                    <input
                        id="chat-widget-input"
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={copy.placeholder}
                        className="w-full bg-transparent px-1.5 py-1 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none dark:text-stone-100 sm:text-sm"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        aria-label={copy.sendLabel}
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-600 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                </form>
            </div>

            {/* Floating Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-label={isOpen ? copy.closeLabel : copy.openLabel}
                className="pointer-events-auto inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
                {isOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                )}
            </button>
        </div>
    );
}
