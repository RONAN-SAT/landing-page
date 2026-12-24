"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";

// Fixed strip above the nav for time-boxed announcements. Pair it with
// <SiteNav withBanner /> so the nav sits below it, and remove both when the
// announcement ends.
export default function AnnouncementBanner({
  href,
  icon: Icon,
  callout,
  message,
  mobileMessage,
}: {
  href: string;
  icon?: LucideIcon;
  /** Highlighted lead text. */
  callout: string;
  /** Optional detail after the callout (hidden on phones unless mobileMessage). */
  message?: string;
  mobileMessage?: string;
}) {
  return (
    <motion.div
      initial={{ y: -48 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-[60] h-10"
    >
      <Link
        href={href}
        className="group flex h-full items-center justify-center gap-2 bg-[#0f0e0e] px-4 text-[#f4efe6] border-b-2 border-[#BCCE75] hover:bg-[#1a1818] transition-colors"
      >
        {Icon && <Icon className="w-3.5 h-3.5 text-[#BCCE75] shrink-0" />}
        <span className="font-bold uppercase tracking-wider text-[11px] sm:text-xs text-[#BCCE75] truncate">
          {callout}
        </span>
        {message && (
          <>
            <span className="hidden sm:inline text-[#f4efe6]/40">·</span>
            <span className="font-medium text-[11px] sm:text-xs truncate">
              <span className="hidden sm:inline">{message}</span>
              {mobileMessage && (
                <span className="sm:hidden">{mobileMessage}</span>
              )}
            </span>
          </>
        )}
        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
