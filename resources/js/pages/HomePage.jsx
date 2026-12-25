import React from 'react';
import MainLayout from '@/layouts/MainLayout';
import HeroSection from '@/components/sections/HeroSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import TechStackSection from '@/components/sections/TechStackSection';

export default function HomePage({ heroVideoUrl, portfolioUrl, onNavigate }) {
    return (
        <MainLayout>
            <HeroSection videoUrl={heroVideoUrl} />
            <PortfolioSection
                portfolioUrl={portfolioUrl}
                onOpenPortfolioPage={() =>
                    onNavigate && onNavigate('portfolio', '')
                }
            />
            <ServicesSection />
            <AboutSection />
            <TechStackSection />
            <TestimonialsSection />
        </MainLayout>
    );
}
