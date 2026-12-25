<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>Vizziocraft — Jasa Pembuatan Website, Aplikasi Mobile &amp; Sistem Bisnis</title>
        <link rel="icon" type="image/png" href="{{ asset('images/favicon.png') }}">
        <link rel="apple-touch-icon" href="{{ asset('images/favicon.png') }}">
        <script>
            if (localStorage.getItem('theme') === 'dark') {
                document.documentElement.classList.add('dark');
            }
        </script>

        @fonts
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    </head>
    <body class="min-h-screen bg-stone-50 text-stone-900 antialiased selection:bg-brand selection:text-white dark:bg-[#121617] dark:text-stone-100">
        <div
            id="app"
            data-page="{{ $page ?? 'home' }}"
            data-home-url="{{ url('/') }}"
            data-portfolio-url="{{ url('/portofolio') }}"
            data-contact-url="{{ url('/kontak') }}"
            data-hero-video="{{ asset('videos/hero-bg.mp4') }}"
        ></div>
    </body>
</html>
