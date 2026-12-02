import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Bus, Smartphone, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/dictionaries/types";
import { ttkliaLink } from "@/lib/navigation";
import { pathFor, type Locale } from "@/lib/i18n";

interface ExploreSectionProps {
    locale: Locale;
    dict: Dictionary["home"]["explore"];
}

interface Card {
    key: "restaurants" | "travelSim" | "guides" | "getAround";
    icon: LucideIcon;
    href: string;
    external?: boolean;
}

/**
 * Quick routes into the site, under the hero ("Start exploring" scrolls here).
 * The mockup's Attractions and Things to do cards wait for pages to point at;
 * until then the cards cover what exists. Get Around is the ttklia link.
 */
export function ExploreSection({ locale, dict }: ExploreSectionProps) {
    const cards: Card[] = [
        { key: "restaurants", icon: UtensilsCrossed, href: pathFor(locale, "/restaurants") },
        { key: "travelSim", icon: Smartphone, href: pathFor(locale, "/travel-sim-malaysia") },
        { key: "guides", icon: BookOpen, href: pathFor(locale, "/blog") },
        { key: "getAround", icon: Bus, href: ttkliaLink("homepage", "explore_get_around"), external: true },
    ];

    return (
        <section id="explore" className="scroll-mt-14 pt-12 pb-4 sm:pt-16 sm:pb-8 lg:pt-20 lg:pb-10">
            <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="section-header">
                    <h2 className="section-title">{dict.title}</h2>
                    <p className="section-description">{dict.description}</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                    {cards.map(({ key, icon: Icon, href, external }) => {
                        const content = (
                            <>
                                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 mb-4">
                                    <Icon className="w-6 h-6" aria-hidden />
                                </span>
                                <span className="block text-base sm:text-lg font-bold text-[var(--foreground)] mb-1">
                                    {dict[key].title}
                                </span>
                                <span className="block text-sm text-[var(--muted)] leading-snug mb-10">
                                    {dict[key].body}
                                </span>
                                <span className="absolute bottom-4 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-[var(--background-alt)] text-[var(--foreground)] group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                    {external ? <ArrowUpRight className="w-4 h-4" aria-hidden /> : <ArrowRight className="w-4 h-4" aria-hidden />}
                                </span>
                            </>
                        );
                        const className =
                            "group relative block h-full p-4 sm:p-6 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] hover:border-primary-500/50 hover:shadow-md transition-all";
                        return external ? (
                            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={className}>
                                {content}
                                <span className="sr-only">{dict.opensNewTab}</span>
                            </a>
                        ) : (
                            <Link key={key} href={href} className={className}>
                                {content}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
