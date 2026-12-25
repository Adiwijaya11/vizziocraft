import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import HomePage from '@/pages/HomePage';
import PortfolioPage from '@/pages/PortfolioPage';
import ContactPage from '@/pages/ContactPage';
import PageLoader from '@/components/ui/PageLoader';
import { LanguageProvider } from '@/context/LanguageContext';

function AppRoot({ initialPage, homeUrl, portfolioUrl, contactUrl, heroVideoUrl }) {
    const [page, setPage] = useState(initialPage);
    const [isLoading, setIsLoading] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        const onPopState = () => {
            const path = window.location.pathname;
            if (path.endsWith('/portofolio')) {
                setPage('portfolio');
            } else if (path.endsWith('/kontak')) {
                setPage('contact');
            } else {
                setPage('home');
            }
        };
        window.addEventListener('popstate', onPopState);
        return () => {
            window.removeEventListener('popstate', onPopState);
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    const resolveUrl = (targetPage) => {
        if (targetPage === 'portfolio') {
            return portfolioUrl;
        }
        if (targetPage === 'contact') {
            return contactUrl;
        }
        return homeUrl;
    };

    const handleNavigate = (targetPage, hash = '') => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        const targetUrl = resolveUrl(targetPage);
        setIsLoading(true);

        timerRef.current = setTimeout(() => {
            window.history.pushState({}, '', `${targetUrl}${hash}`);
            setPage(targetPage);

            if (hash) {
                window.requestAnimationFrame(() => {
                    const el = document.querySelector(hash);
                    if (el) {
                        el.scrollIntoView({ behavior: 'auto', block: 'start' });
                    } else {
                        window.scrollTo({ top: 0, behavior: 'auto' });
                    }
                });
            } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
            }

            timerRef.current = setTimeout(() => {
                setIsLoading(false);
            }, 340);
        }, 300);
    };

    return (
        <LanguageProvider onNavigate={handleNavigate}>
            <PageLoader visible={isLoading} />
            {page === 'portfolio' ? (
                <PortfolioPage homeUrl={homeUrl} onNavigate={handleNavigate} />
            ) : page === 'contact' ? (
                <ContactPage homeUrl={homeUrl} onNavigate={handleNavigate} />
            ) : (
                <HomePage
                    heroVideoUrl={heroVideoUrl}
                    portfolioUrl={portfolioUrl}
                    onNavigate={handleNavigate}
                />
            )}
        </LanguageProvider>
    );
}

const container = document.getElementById('app');

if (container) {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    const inferredPage = path.endsWith('/portofolio')
        ? 'portfolio'
        : path.endsWith('/kontak')
          ? 'contact'
          : 'home';
    const initialPage = container.dataset.page || inferredPage;
    const homeUrl = container.dataset.homeUrl || '/';
    const portfolioUrl = container.dataset.portfolioUrl || '/portofolio';
    const contactUrl = container.dataset.contactUrl || '/kontak';
    const heroVideoUrl = container.dataset.heroVideo || '/videos/hero-bg.mp4';

    createRoot(container).render(
        <React.StrictMode>
            <AppRoot
                initialPage={initialPage}
                homeUrl={homeUrl}
                portfolioUrl={portfolioUrl}
                contactUrl={contactUrl}
                heroVideoUrl={heroVideoUrl}
            />
        </React.StrictMode>
    );
}
