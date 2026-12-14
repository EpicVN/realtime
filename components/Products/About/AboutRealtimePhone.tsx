"use client";

import { Link } from "@/i18n/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import {
  FaApple,
  FaArrowRight,
  FaBolt,
  FaCircleInfo,
  FaCompress,
  FaDownload,
  FaExpand,
  FaLayerGroup,
  FaMoon,
  FaPhone,
  FaShieldHalved,
  FaThumbtack,
  FaWandMagicSparkles,
  FaWindows,
  FaXmark,
} from "react-icons/fa6";

const AboutRealtimePhone = () => {
  const t = useTranslations("Products.RealtimePhone.About");
  const [activeIndex, setActiveIndex] = useState(0);
  const [showLicense, setShowLicense] = useState(false);

  // State tương tác nhỏ cho 2 card minh họa Compact Mode & Always on Top
  const [isCompactDemo, setIsCompactDemo] = useState(true);
  const [isPinnedDemo, setIsPinnedDemo] = useState(true);

  const TEXTS = [
    {
      shortTitle: t("tab1.shortTitle"),
      title: t("tab1.title"),
      description: t("tab1.description"),
      image: "/images/products/realtimephone/img1.png",
    },
    {
      shortTitle: t("tab2.shortTitle"),
      title: t("tab2.title"),
      description: t("tab2.description"),
      image: "/images/products/realtimephone/img2.png",
    },
    {
      shortTitle: t("tab3.shortTitle"),
      title: t("tab3.title"),
      description: t("tab3.description"),
      image: "/images/products/realtimephone/img3.png",
    },
    {
      shortTitle: t("tab4.shortTitle"),
      title: t("tab4.title"),
      description: t("tab4.description"),
      image: "/images/products/realtimephone/img4.png",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TEXTS.length);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <div className="bg-white dark:bg-gray-950 overflow-hidden">
      {/* ================= PHẦN 1: HERO GIỚI THIỆU SẢN PHẨM ================= */}
      <section className="pt-8 pb-16 lg:pt-12 lg:pb-20 min-h-[calc(100vh-80px)] flex items-center">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* --- CỘT TRÁI (5 cột) --- */}
          <div className="lg:col-span-5 flex flex-col justify-center items-start order-2 lg:order-1 relative z-10 w-full">
            <div className="mb-5 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
                {t("tag")}
              </span>
            </div>

            <div className="w-full min-h-45 mb-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="w-full"
                >
                  <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 leading-tight tracking-tight">
                    {TEXTS[activeIndex].title}
                  </h2>
                  <p className="text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                    {TEXTS[activeIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* --- NAV --- */}
            <div className="w-full grid grid-cols-4 gap-3 sm:gap-4 mb-8 border-b border-gray-100 dark:border-gray-800 pb-5">
              {TEXTS.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className="cursor-pointer group flex flex-col gap-3 relative"
                  >
                    <span
                      className={`text-xs font-bold uppercase tracking-wider transition-colors duration-300 truncate ${
                        isActive
                          ? "text-blue-600 dark:text-white"
                          : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-400"
                      }`}
                    >
                      {item.shortTitle}
                    </span>
                    <div className="h-1 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden relative">
                      {isActive ? (
                        <motion.div
                          className="h-full bg-blue-600 dark:bg-white"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 6, ease: "linear" }}
                          onAnimationComplete={handleNext}
                          layoutId="activeProgressPhone"
                        />
                      ) : (
                        <div
                          className={`h-full w-full ${
                            index < activeIndex
                              ? "bg-gray-300 dark:bg-gray-700"
                              : "bg-transparent"
                          }`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* --- CTA + BẢN QUYỀN GỌN --- */}
            <div className="flex flex-col items-start gap-2.5 w-full relative">
              <Link
                href="/products/realtimephone/download"
                className="group inline-flex items-center justify-center space-x-2.5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 font-bold rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-1"
              >
                <FaDownload className="text-lg" />
                <span>{t("buttons.download")}</span>
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 pl-1 pt-0.5">
                <FaWindows className="text-blue-500 text-sm shrink-0" />
                <FaApple className="text-gray-800 dark:text-gray-200 text-sm shrink-0" />
                <span>{t("os_support")}</span>
              </div>

              <div className="relative pl-1">
                <div className="flex flex-col items-start gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <span>{t("copyright_line")}</span>
                  <button
                    type="button"
                    onClick={() => setShowLicense((prev) => !prev)}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    <FaCircleInfo className="text-[11px]" />
                    <span>{t("copyright_title").replace(":", "")}</span>
                  </button>
                </div>

                <AnimatePresence>
                  {showLicense && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute bottom-full left-0 mb-3 w-[320px] sm:w-[420px] z-30 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl p-4 text-xs text-gray-600 dark:text-gray-300 leading-relaxed"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-gray-900 dark:text-white">
                          {t("copyright_title")}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowLicense(false)}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 cursor-pointer"
                          aria-label="Close"
                        >
                          <FaXmark />
                        </button>
                      </div>
                      <p className="mb-2">{t("copyright_body")}</p>
                      <p className="text-gray-500 dark:text-gray-400">
                        {t("copyright_contact_label")}{" "}
                        <a
                          href={`mailto:${t("copyright_email")}`}
                          className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {t("copyright_email")}
                        </a>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* --- CỘT PHẢI (7 cột) --- */}
          <div className="lg:col-span-7 w-full order-1 lg:order-2">
            <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden border border-blue-100/80 dark:border-gray-800 bg-gradient-to-br from-blue-50 via-indigo-50/60 to-sky-100/80 dark:from-gray-900 dark:via-blue-950/40 dark:to-gray-900 shadow-2xl shadow-blue-900/10 dark:shadow-none flex items-center justify-center p-3 sm:p-5">
              <div
                className="absolute inset-0 opacity-35 dark:opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#3b82f6 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />

              <div className="absolute w-80 h-80 bg-blue-400/20 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

              <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-blue-100 dark:border-gray-700 shadow-sm text-xs font-semibold text-gray-800 dark:text-gray-200">
                <FaShieldHalved className="text-blue-600 dark:text-blue-400 text-sm shrink-0" />
                <span>{t("badge_highlight")}</span>
              </div>

              <div className="relative z-10 w-full h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="relative w-full h-full transition-transform duration-500 hover:scale-[1.03]"
                  >
                    <Image
                      src={TEXTS[activeIndex].image}
                      alt={TEXTS[activeIndex].title}
                      fill
                      className="object-contain object-center drop-shadow-[0_22px_38px_rgba(15,23,42,0.18)]"
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PHẦN 2: 3 TÍNH NĂNG ĐA NHIỆM MỚI ================= */}
      <section className="py-20 bg-slate-50/70 dark:bg-gray-900/40 border-y border-gray-100 dark:border-gray-800/80">
        <div className="container mx-auto px-6">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
              <FaWandMagicSparkles className="text-xs" />
              <span>{t("workspace.badge")}</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
              {t("workspace.title")}
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {t("workspace.subtitle")}
            </p>
          </div>

          {/* 3 Card Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {/* --- CARD 1: COMPACT MODE (SIÊU THU GỌN) --- */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/80 dark:border-gray-800 shadow-lg shadow-gray-200/40 dark:shadow-none overflow-hidden flex flex-col"
            >
              {/* Khu vực minh họa tương tác */}
              <div className="relative h-60 bg-gradient-to-br from-blue-50 via-sky-50/60 to-indigo-50/70 dark:from-gray-800/70 dark:via-blue-950/30 dark:to-gray-900 p-5 flex flex-col items-center justify-center overflow-hidden">
                {/* Nút chuyển đổi chế độ thử ngay */}
                <button
                  type="button"
                  onClick={() => setIsCompactDemo((prev) => !prev)}
                  className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-gray-800/90 border border-blue-200 dark:border-gray-700 text-[11px] font-bold text-blue-600 dark:text-blue-400 shadow-sm hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                >
                  {isCompactDemo ? (
                    <>
                      <FaExpand className="text-[10px]" />
                      <span>{t("workspace.compact.demo_expand")}</span>
                    </>
                  ) : (
                    <>
                      <FaCompress className="text-[10px]" />
                      <span>{t("workspace.compact.demo_compact")}</span>
                    </>
                  )}
                </button>

                {/* Mockup cửa sổ RealtimePhone */}
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className={`bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200/90 dark:border-gray-700 overflow-hidden ${
                    isCompactDemo ? "w-full max-w-[265px]" : "w-[175px]"
                  }`}
                >
                  {/* Title bar */}
                  <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-400" />
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                      Realtime Phone
                    </span>
                    <span className="w-6" />
                  </div>

                  {/* Status + Quick icons */}
                  <div className="px-3 py-1.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1.5 font-bold text-gray-700 dark:text-gray-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>1001</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <FaThumbtack className="text-blue-500" />
                      <FaBolt />
                      <FaMoon />
                    </div>
                  </div>

                  {isCompactDemo ? (
                    <div className="p-2.5 space-y-2">
                      {/* Thanh nhập số Enter để gọi */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 px-2.5 py-1.5 rounded-lg border border-blue-400 bg-blue-50/30 dark:bg-gray-800 text-[10px] text-gray-500 dark:text-gray-300 truncate">
                          {t("workspace.compact.demo_placeholder")}
                        </div>
                        <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                          <FaPhone className="text-[10px]" />
                        </div>
                      </div>
                      {/* 2 dòng lịch sử gọn */}
                      <div className="space-y-1 text-[10px] text-gray-600 dark:text-gray-300">
                        <div className="flex items-center justify-between px-1 py-0.5 rounded bg-gray-50 dark:bg-gray-800/60">
                          <span className="font-semibold">0933 119 056</span>
                          <span className="text-gray-400">11:35</span>
                        </div>
                        <div className="flex items-center justify-between px-1 py-0.5">
                          <span className="font-semibold">0908 421 889</span>
                          <span className="text-gray-400">11:32</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Chế độ bàn phím đầy đủ thu nhỏ */
                    <div className="p-2.5 flex flex-col items-center gap-2">
                      <div className="grid grid-cols-3 gap-1.5 w-full px-3">
                        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map(
                          (num) => (
                            <div
                              key={num}
                              className="h-5 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[9px] font-bold text-gray-700 dark:text-gray-300"
                            >
                              {num}
                            </div>
                          ),
                        )}
                      </div>
                      <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
                        <FaPhone className="text-[10px]" />
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Nội dung mô tả */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <FaCompress />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t("workspace.compact.title")}
                  </h4>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {t("workspace.compact.desc")}
                </p>
              </div>
            </motion.div>

            {/* --- CARD 2: GHIM ỨNG DỤNG (ALWAYS ON TOP) --- */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/80 dark:border-gray-800 shadow-lg shadow-gray-200/40 dark:shadow-none overflow-hidden flex flex-col"
            >
              {/* Khu vực minh họa tương tác */}
              <div className="relative h-60 bg-gradient-to-br from-indigo-50 via-blue-50/50 to-cyan-50/70 dark:from-gray-800/70 dark:via-indigo-950/30 dark:to-gray-900 p-5 flex items-center justify-center overflow-hidden">
                {/* Cửa sổ nền (CRM / Excel) */}
                <div className="w-full h-44 bg-white/80 dark:bg-gray-800/80 rounded-xl border border-gray-200 dark:border-gray-700 p-3 flex flex-col gap-2 opacity-80">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600" />
                      <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600" />
                      <span className="text-[10px] font-semibold text-gray-400 ml-1">
                        CRM / Excel Workspace
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-3 rounded bg-gray-200/80 dark:bg-gray-700" />
                    <div className="h-3 rounded bg-gray-200/80 dark:bg-gray-700" />
                    <div className="h-3 rounded bg-blue-100 dark:bg-blue-900/40" />
                  </div>
                  <div className="space-y-1.5 mt-1">
                    <div className="h-2.5 w-5/6 rounded bg-gray-100 dark:bg-gray-700/60" />
                    <div className="h-2.5 w-4/6 rounded bg-gray-100 dark:bg-gray-700/60" />
                    <div className="h-2.5 w-3/4 rounded bg-gray-100 dark:bg-gray-700/60" />
                    <div className="h-2.5 w-1/2 rounded bg-gray-100 dark:bg-gray-700/60" />
                  </div>
                </div>

                {/* Cửa sổ RealtimePhone được ghim nổi phía trên */}
                <motion.div
                  animate={
                    isPinnedDemo
                      ? { y: 0, scale: 1, opacity: 1 }
                      : { y: 18, scale: 0.93, opacity: 0.65 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`absolute bottom-5 right-5 w-48 bg-white dark:bg-gray-900 rounded-2xl border p-3 transition-shadow ${
                    isPinnedDemo
                      ? "border-blue-500 shadow-2xl shadow-blue-600/25 ring-4 ring-blue-500/10"
                      : "border-gray-300 dark:border-gray-700 shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-800 dark:text-white">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Realtime Phone</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPinnedDemo((prev) => !prev)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                        isPinnedDemo
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                      }`}
                    >
                      <FaThumbtack className="text-[9px]" />
                      <span>
                        {isPinnedDemo
                          ? t("workspace.pin.demo_pinned")
                          : t("workspace.pin.demo_unpinned")}
                      </span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between bg-blue-50/70 dark:bg-gray-800 rounded-lg px-2.5 py-2">
                    <div>
                      <p className="text-[10px] font-bold text-gray-800 dark:text-white">
                        0933 119 056
                      </p>
                      <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        00:42 • Active
                      </p>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <FaPhone className="text-[9px]" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Nội dung mô tả */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <FaThumbtack />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t("workspace.pin.title")}
                  </h4>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {t("workspace.pin.desc")}
                </p>
              </div>
            </motion.div>

            {/* --- CARD 3: TÁCH CỬA SỔ ĐA TÀI KHOẢN (MULTI-WINDOW) --- */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/80 dark:border-gray-800 shadow-lg shadow-gray-200/40 dark:shadow-none overflow-hidden flex flex-col"
            >
              {/* Khu vực minh họa 2 cửa sổ độc lập */}
              <div className="relative h-60 bg-gradient-to-br from-cyan-50 via-blue-50/60 to-sky-100/70 dark:from-gray-800/70 dark:via-cyan-950/30 dark:to-gray-900 p-5 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Cửa sổ tài khoản 1 */}
                  <div className="w-44 bg-white dark:bg-gray-900 rounded-2xl border border-blue-200 dark:border-gray-700 shadow-xl p-3 -translate-x-5 -translate-y-4 group-hover:-translate-x-8 group-hover:-translate-y-5 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-gray-100 dark:border-gray-800">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Ext 1001
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-[9px] font-bold text-blue-600 dark:text-blue-300">
                        CSKH
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-gray-800 dark:text-white">
                          Hotline 1900
                        </p>
                        <p className="text-[9px] text-emerald-600 dark:text-emerald-400">
                          {t("workspace.multiWindow.demo_online")}
                        </p>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                        <FaPhone className="text-[9px]" />
                      </div>
                    </div>
                  </div>

                  {/* Cửa sổ tài khoản 2 tách rời */}
                  <div className="absolute w-44 bg-white dark:bg-gray-900 rounded-2xl border border-emerald-200 dark:border-gray-700 shadow-2xl p-3 translate-x-7 translate-y-8 group-hover:translate-x-10 group-hover:translate-y-9 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-gray-100 dark:border-gray-800">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Ext 2002
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/40 text-[9px] font-bold text-emerald-600 dark:text-emerald-300">
                        Sales
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-gray-800 dark:text-white">
                          0908 421 889
                        </p>
                        <p className="text-[9px] text-blue-600 dark:text-blue-400">
                          {t("workspace.multiWindow.demo_calling")}
                        </p>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <FaPhone className="text-[9px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nội dung mô tả */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                    <FaLayerGroup />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t("workspace.multiWindow.title")}
                  </h4>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {t("workspace.multiWindow.desc")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutRealtimePhone;