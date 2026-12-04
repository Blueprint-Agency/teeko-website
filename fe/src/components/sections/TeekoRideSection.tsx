import Image from "next/image";
import type { Dictionary } from "@/dictionaries/types";
import { TEEKO_RIDE_APP_STORE_URL, TEEKO_RIDE_PLAY_URL } from "@/lib/business";

/**
 * Real Teeko Ride screenshots supplied by the client (Dec 2026), framed here in CSS:
 * E-Hailing booking from KLIA2, the home screen in front, then choosing a vehicle.
 */
const SCREENS: ReadonlyArray<{ src: string; side?: "left" | "right"; main?: boolean }> = [
    { src: "/images/teeko-ride/screen-e-hailing.jpg", side: "left" },
    { src: "/images/teeko-ride/screen-home.jpg", main: true },
    { src: "/images/teeko-ride/screen-vehicle-category.jpg", side: "right" },
];

/**
 * Teeko Ride download section, the hero's "Get the app" target.
 * Badges are the official English artwork from Apple and Google.
 */
export function TeekoRideSection({ dict }: { dict: Dictionary["home"]["ride"] }) {
    return (
        <section id="teeko-ride" className="scroll-mt-14 py-12 sm:py-16">
            <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-[2rem] border border-[var(--border)] bg-[var(--background-alt)] lg:flex lg:min-h-[500px] lg:items-center">
                    <div className="relative z-10 px-6 pt-10 sm:px-10 sm:pt-12 lg:w-[46%] lg:py-14 lg:pl-14 lg:pr-0">
                        <div className="flex items-center gap-3">
                            <Image src="/images/teeko-ride/app-icon.jpg" alt="" width={192} height={192} className="h-12 w-12 rounded-[0.85rem] shadow-sm" />
                            <span className="text-lg font-bold text-[var(--foreground)]">Teeko Ride</span>
                        </div>
                        <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-[var(--foreground)] text-balance [word-break:keep-all]">
                            {dict.title}
                        </h2>
                        <p className="mt-4 max-w-[44ch] text-base sm:text-lg leading-relaxed text-[var(--muted)]">{dict.body}</p>
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href={TEEKO_RIDE_APP_STORE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-[0.6rem] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
                            >
                                <Image src="/images/teeko-ride/app-store-badge.svg" alt={dict.appStore} width={144} height={48} unoptimized className="h-12 w-auto" />
                            </a>
                            <a
                                href={TEEKO_RIDE_PLAY_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-[0.6rem] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
                            >
                                <Image src="/images/teeko-ride/google-play-badge.png" alt={dict.googlePlay} width={564} height={168} className="h-12 w-auto" />
                            </a>
                        </div>
                    </div>

                    <div
                        role="img"
                        aria-label={dict.screens}
                        className="relative mx-auto mt-10 flex w-[calc(100%-2rem)] max-w-[460px] items-center justify-center pb-10 lg:absolute lg:right-8 lg:top-1/2 lg:mt-0 lg:w-[48%] lg:max-w-[520px] lg:-translate-y-1/2 lg:pb-0"
                    >
                        {SCREENS.map((screen) => (
                            <div
                                key={screen.src}
                                className={
                                    screen.main
                                        ? "relative z-10 w-[38%] shrink-0 overflow-hidden rounded-[1.6rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-2xl"
                                        : `relative w-[32%] shrink-0 translate-y-6 overflow-hidden rounded-[1.35rem] border-[4px] border-neutral-900 bg-neutral-900 shadow-xl ${screen.side === "left" ? "-mr-[4%] -rotate-3" : "-ml-[4%] rotate-3"}`
                                }
                            >
                                <Image
                                    src={screen.src}
                                    alt=""
                                    width={499}
                                    height={1080}
                                    sizes={screen.main ? "(min-width: 1024px) 200px, 38vw" : "(min-width: 1024px) 170px, 32vw"}
                                    className="block h-auto w-full rounded-[1.25rem]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
