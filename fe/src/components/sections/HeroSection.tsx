"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { TEEKO_RIDE_APP_STORE_URL, TEEKO_RIDE_PLAY_URL } from "@/lib/business";
import { useDict } from "@/components/providers/LocaleProvider";
import { fmt } from "@/lib/i18n";

/** "Get the app" on a phone goes straight to its store; otherwise the link scrolls. */
function openStoreOnPhone(e: MouseEvent<HTMLAnchorElement>) {
    const ua = navigator.userAgent;
    // iPadOS reports itself as a Mac; touch support tells them apart.
    const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    const store = ios ? TEEKO_RIDE_APP_STORE_URL : /Android/i.test(ua) ? TEEKO_RIDE_PLAY_URL : null;
    if (!store) return;
    e.preventDefault();
    window.location.href = store;
}

/**
 * Banner slides (client-supplied, 2026-12-03). `focus` is the crop's
 * object-position: it keeps the mascot in frame when a phone crops the sides.
 */
const SLIDES = [
    { src: "/images/hero/kl-petronas-street.jpg", focus: "50% 50%" },
    { src: "/images/hero/kl-petaling-street.jpg", focus: "88% 50%" },
    { src: "/images/hero/kl-dataran-merdeka.jpg", focus: "12% 50%" },
    { src: "/images/hero/kl-masjid-jamek.jpg", focus: "10% 50%" },
    { src: "/images/hero/kl-old-railway-station.jpg", focus: "15% 50%" },
    { src: "/images/hero/kl-jalan-alor.jpg", focus: "92% 50%" },
];
const SLIDE_MS = 5000;

export function HeroSection() {
    const dict = useDict();
    const t = dict.home.hero;
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    // Advance every few seconds. A dot click restarts the wait; hovering or
    // focusing the banner, a hidden tab, or reduced motion holds the slide.
    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setTimeout(() => {
            if (!document.hidden) setCurrent((i) => (i + 1) % SLIDES.length);
        }, SLIDE_MS);
        return () => window.clearTimeout(timer);
    }, [current, paused]);

    return (
        <section
            className="relative min-h-[520px] lg:min-h-[580px] flex items-center justify-center overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            {/* Background slides, cross-fading */}
            {SLIDES.map((slide, index) => (
                <Image
                    key={slide.src}
                    src={slide.src}
                    alt=""
                    fill
                    preload={index === 0}
                    sizes="100vw"
                    className="object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
                    style={{ objectPosition: slide.focus, opacity: index === current ? 1 : 0 }}
                />
            ))}

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
            <div className="relative z-10 max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    {t.titleBefore}<span className="text-primary-400 italic">{t.titleHighlight}</span>{t.titleAfter}
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
                    {t.subtitle}
                </p>

                {/* CTAs: scroll to the Explore cards, or get Teeko Ride. On a phone
                    "Get the app" opens that phone's store; elsewhere it scrolls to the
                    Teeko Ride section, which has both store badges. */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
                    <a
                        href="#explore"
                        className="inline-flex items-center gap-2 px-7 py-4 bg-primary-500 hover:bg-primary-600 text-white text-base sm:text-lg font-bold rounded-full transition-colors shadow-lg"
                    >
                        {t.startExploring}
                        <ArrowRight className="w-5 h-5" aria-hidden />
                    </a>
                    <a
                        href="#teeko-ride"
                        onClick={openStoreOnPhone}
                        className="inline-flex items-center gap-2 px-7 py-4 border border-white/70 hover:bg-white hover:text-gray-900 text-white text-base sm:text-lg font-bold rounded-full transition-colors backdrop-blur-sm bg-black/20"
                    >
                        <Smartphone className="w-5 h-5" aria-hidden />
                        {t.getApp}
                    </a>
                </div>
            </div>

            {/* Slide dots */}
            <div className="absolute bottom-6 inset-x-0 z-10 flex justify-center gap-2">
                {SLIDES.map((slide, index) => (
                    <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrent(index)}
                        aria-label={fmt(t.goToSlide, { n: index + 1 })}
                        aria-current={index === current ? "true" : undefined}
                        className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === current
                            ? "w-6 bg-primary-500"
                            : "w-2 bg-white/50 hover:bg-white/70"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}

