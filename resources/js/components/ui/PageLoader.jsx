import React from 'react';
import { BRAND } from '@/data/navigation';

export default function PageLoader({ visible }) {
    return (
        <div
            aria-hidden={!visible}
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand text-white transition-opacity duration-300 ease-out dark:bg-[#121617] ${
                visible
                    ? 'pointer-events-auto opacity-100'
                    : 'pointer-events-none opacity-0'
            }`}
        >
            {/* 3 Staggered Bouncing White Dots */}
            <div className="flex items-center gap-2.5" role="status" aria-label="Loading">
                <span
                    className="animate-loader-bounce h-3.5 w-3.5 rounded-full bg-white"
                    style={{ animationDelay: '0ms' }}
                />
                <span
                    className="animate-loader-bounce h-3.5 w-3.5 rounded-full bg-white"
                    style={{ animationDelay: '140ms' }}
                />
                <span
                    className="animate-loader-bounce h-3.5 w-3.5 rounded-full bg-white"
                    style={{ animationDelay: '280ms' }}
                />
            </div>

            <span className="mt-4 text-sm font-bold tracking-tight text-white">
                {BRAND.name}
            </span>
        </div>
    );
}
