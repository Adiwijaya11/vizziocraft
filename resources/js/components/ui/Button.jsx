import React from 'react';

const VARIANTS = {
    primary:
        'bg-brand text-white hover:bg-brand-600 focus-visible:ring-brand shadow-xs',
    secondary:
        'bg-white text-stone-800 border border-stone-300 hover:bg-stone-100 focus-visible:ring-stone-400',
    ghost:
        'text-stone-700 hover:text-stone-950 hover:bg-stone-100 focus-visible:ring-stone-400',
    light:
        'bg-white text-brand-700 hover:bg-stone-100 focus-visible:ring-white shadow-xs',
    'outline-light':
        'border border-white/30 bg-brand/80 text-white hover:bg-brand focus-visible:ring-white',
};

const SIZES = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-5 py-3 text-base',
};

export default function Button({
    as = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
}) {
    const Component = as;
    const baseClasses =
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

    return (
        <Component
            className={`${baseClasses} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`}
            {...props}
        >
            {children}
        </Component>
    );
}
