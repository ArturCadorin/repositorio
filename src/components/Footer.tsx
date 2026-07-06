"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm text-gray-500">
          &copy; {year} Artur Cadorin. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
