"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, Sparkles, User as UserIcon, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "../shared/ThemeSwitch";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MAIN_MENU } from "@/lib/navigation";
import { useDict, useLocalePath } from "@/components/providers/LocaleProvider";
import { stripLocale, type Locale } from "@/lib/i18n";
import { languageLinks, samePath } from "@/lib/seo";

/**
 * `languageLinks`: where the language switcher sends each language. Pages
 * whose URL differs by language (blog posts) pass it; everything else gets
 * the same path in every language.
 */
export function Navigation({
    forceSolid = false,
    languageLinks: links,
}: {
    forceSolid?: boolean;
    languageLinks?: Record<Locale, string>;
}) {
    const dict = useDict();
    const localePath = useLocalePath();
    const pathname = usePathname();
    const switcherLinks = links ?? languageLinks(samePath(stripLocale(pathname ?? "/")));
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolledState, setIsScrolledState] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const isScrolled = isScrolledState || forceSolid;

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);

        const handleScroll = () => {
            setIsScrolledState(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = MAIN_MENU;
    // The page the visitor is on, for the underline. Home matches only itself;
    // a section also matches its detail pages (/blog/some-post under Blog).
    const currentPath = stripLocale(pathname ?? "/");
    const isActive = (href: string) =>
        href === "/" ? currentPath === "/" : currentPath === href || currentPath.startsWith(`${href}/`);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled
                ? "bg-white/90 dark:bg-[#0b0f14]/90 backdrop-blur-md shadow-sm border-b border-[var(--border)]"
                : "bg-transparent border-b border-transparent"
                }`}
        >
            <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14">
                    <Link href={localePath("/")} className="flex items-center gap-2 group">
                        <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0">
                            <img
                                src="/teeko-icon.png"
                                alt="Teeko"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className={`text-lg font-bold transition-colors ${isScrolled
                            ? "text-gray-900 dark:text-white"
                            : "text-white"
                            }`}>
                            Teeko
                        </span>
                    </Link>

                    {/* Center Menu - Desktop */}
                    <div className="hidden lg:flex items-center gap-1">
                        {menuItems.map((item) => (
                            item.external ? (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-1 whitespace-nowrap px-3 xl:px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${item.special
                                        // An outlined button with an arrow: an action that leaves the
                                        // site, not a "you are here" marker (designer feedback, Dec 2026).
                                        ? `border border-primary-500 hover:bg-primary-500 hover:text-white ${isScrolled
                                            ? "text-primary-600 dark:text-primary-400"
                                            : "text-white bg-black/20 backdrop-blur-sm"}`
                                        : isScrolled
                                            ? "text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-[var(--background-alt)]"
                                            : "text-white/90 hover:text-white hover:bg-white/10"
                                        }`}
                                >
                                    {dict.common.nav[item.labelKey]}
                                    {item.special && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />}
                                </a>
                            ) : (
                                <Link
                                    key={item.href}
                                    href={localePath(item.href)}
                                    aria-current={isActive(item.href) ? "page" : undefined}
                                    className={`relative whitespace-nowrap px-3 xl:px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive(item.href)
                                        ? `after:absolute after:left-3 after:right-3 xl:after:left-4 xl:after:right-4 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary-500 ${isScrolled ? "text-gray-900 dark:text-white" : "text-white"}`
                                        : isScrolled
                                            ? "text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-[var(--background-alt)]"
                                            : "text-white/90 hover:text-white hover:bg-white/10"
                                        }`}
                                >
                                    {dict.common.nav[item.labelKey]}
                                </Link>
                            )
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block">
                            <LanguageSwitcher links={switcherLinks} tone={isScrolled ? "solid" : "overlay"} />
                        </div>
                        <ThemeSwitch isScrolled={isScrolled} />

                        {isLoggedIn ? (
                            <Link
                                href={localePath("/profile")}
                                className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full transition-all ${isScrolled
                                    ? "bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:text-primary-600"
                                    : "bg-white/10 text-white hover:bg-white/20"
                                    } shadow-sm overflow-hidden border border-white/10`}
                            >
                                <UserIcon className="w-5 h-5" />
                            </Link>
                        ) : (
                            <Link
                                href={localePath("/auth/login")}
                                className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-full transition-colors shadow-sm"
                            >
                                {dict.common.nav.signIn}
                            </Link>
                        )}

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={dict.common.nav.toggleMenu}
                            aria-expanded={mobileMenuOpen}
                            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled
                                ? "hover:bg-gray-100 dark:hover:bg-gray-800"
                                : "hover:bg-white/10"
                                }`}
                        >
                            {mobileMenuOpen ? (
                                <X className={`w-6 h-6 ${isScrolled ? "text-gray-900 dark:text-white" : "text-white"}`} />
                            ) : (
                                <Menu className={`w-6 h-6 ${isScrolled ? "text-gray-900 dark:text-white" : "text-white"}`} />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Fixed overlay */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-14 z-40">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setMobileMenuOpen(false)}
                    />

                    {/* Menu Panel */}
                    <div className="relative bg-[var(--card-bg)] border-b border-[var(--border)] shadow-2xl mx-4 mt-2 rounded-2xl overflow-hidden border border-[var(--border)]">
                        <div className="p-4 space-y-1">
                            {menuItems.map((item) => (
                                item.external ? (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center gap-1.5 px-4 py-3 text-base font-medium rounded-xl transition-colors ${item.special
                                            ? "text-primary-600 dark:text-primary-400 border border-primary-500"
                                            : "text-[var(--foreground)] hover:bg-[var(--background-alt)]"
                                            }`}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {dict.common.nav[item.labelKey]}
                                        {item.special && <ArrowUpRight className="w-4 h-4" aria-hidden />}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.href}
                                        href={localePath(item.href)}
                                        aria-current={isActive(item.href) ? "page" : undefined}
                                        className={`block px-4 py-3 text-base font-medium text-[var(--foreground)] rounded-xl transition-colors ${isActive(item.href)
                                            ? "bg-[var(--background-alt)] border-l-2 border-primary-500"
                                            : "hover:bg-[var(--background-alt)]"
                                            }`}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {dict.common.nav[item.labelKey]}
                                    </Link>
                                )
                            ))}
                        </div>
                        <div className="px-8 pb-3">
                            <LanguageSwitcher links={switcherLinks} />
                        </div>
                        <div className="p-4 pt-0">
                            {isLoggedIn ? (
                                <Link
                                    href={localePath("/profile")}
                                    className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[var(--background-alt)] text-[var(--foreground)] font-semibold rounded-xl transition-colors border border-[var(--border)]"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <UserIcon className="w-5 h-5" />
                                    <span>{dict.common.nav.myProfile}</span>
                                </Link>
                            ) : (
                                <Link
                                    href={localePath("/auth/login")}
                                    className="block w-full px-5 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors text-center"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {dict.common.nav.signIn}
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

