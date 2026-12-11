"use client";

import { Loader2 } from "lucide-react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { useDict } from "@/components/providers/LocaleProvider";
import { languageLinks, samePath } from "@/lib/seo";

// Blog slugs differ by language, so while a post loads the switcher cannot
// know the other versions' URLs. Point it at each language's blog index, not
// at this slug under another prefix, which would be a "Post Not Found" page.
export default function Loading() {
    const dict = useDict();
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-zinc-950 dark:to-zinc-900">
            <Navigation forceSolid languageLinks={languageLinks(samePath("/blog"))} />
            <div className="container mx-auto px-4 py-16 pt-24 text-center">
                <div className="flex flex-col items-center justify-center h-64">
                    <Loader2 className="h-12 w-12 animate-spin text-red-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400 animate-pulse">
                        {dict.blog.list.loading}
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    );
}
