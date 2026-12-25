import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/ui/ChatWidget';

export default function MainLayout({
    children,
    navScrollThreshold = 24,
    navAlwaysSolid = false,
    navLiquidEdge = false,
}) {
    return (
        <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-[#121617] dark:text-stone-100">
            <Navbar
                scrollThreshold={navScrollThreshold}
                alwaysSolid={navAlwaysSolid}
                enableLiquidEdge={navLiquidEdge}
            />
            <main className="flex-1">{children}</main>
            <Footer />
            <ChatWidget />
        </div>
    );
}
