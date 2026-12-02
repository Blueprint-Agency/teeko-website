"use client";

import { useState, useEffect } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { HERO_STATS, TEEKO_RIDE_APP_STORE_URL, TEEKO_RIDE_PLAY_URL } from "@/lib/business";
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

const heroImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&q=80",
];

export function HeroSection() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const dict = useDict();
    const t = dict.home.hero;
    const statLabels: Record<string, string> = t.stats;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center justify-center overflow-hidden">
            {/* Background Images */}
            {heroImages.map((image, index) => (
                <div
                    key={index}
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out"
                    style={{
                        backgroundImage: `url('${image}')`,
                        opacity: currentImageIndex === index ? 1 : 0,
                    }}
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

                {/* Quick Stats: values come from lib/business.ts, never inline */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-12">
                    {HERO_STATS.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-0.5">{stat.value}</div>
                            <div className="text-[10px] sm:text-xs text-white/70">{statLabels[stat.label] ?? stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Slide Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${currentImageIndex === index
                                ? "w-6 bg-primary-500"
                                : "bg-white/50 hover:bg-white/70"
                                }`}
                            aria-label={fmt(t.goToSlide, { n: index + 1 })}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

