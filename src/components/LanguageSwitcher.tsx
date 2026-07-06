"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTransition } from "react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: "pt" | "en") {
    startTransition(() => router.replace(pathname, { locale: next }));
  }

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-1">
      {(["pt", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => switchLocale(l)}
          disabled={isPending}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-all ${
            locale === l
              ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow shadow-primary-500/30"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
