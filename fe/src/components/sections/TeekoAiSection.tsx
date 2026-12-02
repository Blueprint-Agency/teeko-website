import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { Dictionary } from "@/dictionaries/types";
import { TEEKO_AI_WHATSAPP_URL, TTKLIA_URL } from "@/lib/business";
import { fmt } from "@/lib/i18n";

const SITE = new URL(TTKLIA_URL).host;

/**
 * Teeko AI on WhatsApp: a red band with the copy and the one action, and the
 * illustration beside it (the two Teeko mascots, a phone and chat bubbles,
 * generated on Higgsfield, Dec 2026). On wide screens the illustration rises
 * above the band's top edge. It is decorative: the copy says the same thing.
 */
export function TeekoAiSection({ dict }: { dict: Dictionary["home"]["teekoAi"] }) {
    return (
        <section className="pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-24 lg:pb-16">
            <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-[2rem] bg-primary-600 lg:flex lg:min-h-[400px] lg:items-center">
                    <div className="relative z-10 px-6 pt-10 sm:px-10 sm:pt-12 lg:w-[48%] lg:py-14 lg:pl-14 lg:pr-4 xl:w-[46%] xl:pr-0">
                        <h2 className="text-[1.75rem] sm:text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance [word-break:keep-all]">
                            {dict.title}
                        </h2>
                        <p className="mt-4 max-w-[44ch] text-base sm:text-lg leading-relaxed text-primary-50/90">
                            {fmt(dict.body, { site: SITE })}
                        </p>
                        <a
                            href={TEEKO_AI_WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-base font-bold text-gray-900 shadow-[0_10px_24px_-10px_rgba(60,0,0,0.6)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            <MessageCircle className="h-5 w-5 text-[#1fa855]" aria-hidden />
                            {dict.button}
                            <span className="sr-only">{dict.opensNewTab}</span>
                        </a>
                    </div>

                    <Image
                        src="/images/teeko-ai/teeko-ai-whatsapp.png"
                        alt=""
                        width={1440}
                        height={956}
                        sizes="(min-width: 1024px) 720px, (min-width: 640px) 560px, 100vw"
                        className="mx-auto mt-6 block w-full max-w-[560px] lg:absolute lg:bottom-0 lg:right-3 lg:mt-0 lg:w-[50%] lg:max-w-[720px] xl:w-[56%]"
                    />
                </div>
            </div>
        </section>
    );
}
