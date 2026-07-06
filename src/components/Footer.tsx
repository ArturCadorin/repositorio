"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-white/5 py-8 text-center">
      <p className="text-sm text-gray-600">
        &copy; {new Date().getFullYear()} Artur Cadorin — {t("rights")}
      </p>
    </footer>
  );
}
