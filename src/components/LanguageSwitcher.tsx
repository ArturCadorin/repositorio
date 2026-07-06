"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTransition } from "react";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(newLocale: "pt" | "en") {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
      <button
        onClick={() => switchLocale("pt")}
        disabled={isPending}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          locale === "pt"
            ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
            : "text-gray-400 hover:text-white"
        }`}
      >
        PT
      </button>
      <button
        onClick={() => switchLocale("en")}
        disabled={isPending}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          locale === "en"
            ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
            : "text-gray-400 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}
