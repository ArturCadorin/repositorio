"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary-500)_0%,_transparent_50%)] opacity-[0.07]" />
      <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] animate-gradient rounded-full bg-gradient-to-br from-primary-500/15 via-accent-500/10 to-primary-600/15 blur-[128px]" />
      <div className="absolute -bottom-20 right-1/4 h-[400px] w-[400px] animate-gradient rounded-full bg-gradient-to-tr from-accent-500/15 via-primary-400/10 to-accent-400/15 blur-[128px]" style={{ animationDelay: "3s" }} />
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-600/5 blur-[100px]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 lg:flex-row lg:gap-20">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-primary-400 uppercase">
            {t("greeting")}
          </p>
          <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            {t("name")}
          </h1>
          <p className="text-gradient mb-6 text-xl font-semibold md:text-2xl">
            {t("role")}
          </p>
          <p className="mb-10 max-w-lg text-lg leading-relaxed text-gray-400">
            {t("description")}
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:shadow-xl hover:shadow-primary-500/30 hover:brightness-110"
            >
              <MessageCircle size={18} />
              {t("cta_contact")}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3.5 font-semibold text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              {t("cta_projects")}
            </a>
          </div>
        </motion.div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex-shrink-0"
        >
          <div className="animate-float relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary-500 via-accent-500 to-primary-400 opacity-75 blur-sm" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/10 md:h-80 md:w-80">
              <Image
                src="/profile.jpg"
                alt="Artur Cadorin"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-gray-500 transition-colors hover:text-primary-400">
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
