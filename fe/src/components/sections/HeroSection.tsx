"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { TEEKO_RIDE_APP_STORE_URL, TEEKO_RIDE_PLAY_URL } from "@/lib/business";
import { useDict } from "@/components/providers/LocaleProvider";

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

export function HeroSection() {
    const dict = useDict();
    const t = dict.home.hero;

    return (
        <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <Image
                src="/images/hero/kl-petronas-street.jpg"
                alt=""
                fill
                preload
                sizes="100vw"
                className="object-cover object-center"
            />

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
        </section>
    );
}

