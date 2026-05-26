"use client";

import { motion } from "framer-motion";

export function MotionSection({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-white/80 bg-white/75 p-5 shadow-sm ${className}`}>
      <div className="shimmer h-4 w-28 rounded-full bg-slate-200" />
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_160px]">
        <div>
          <div className="shimmer h-8 w-48 rounded-lg bg-slate-200" />
          <div className="mt-4 flex items-center gap-3">
            <div className="shimmer h-3 w-24 rounded-full bg-slate-200" />
            <div className="shimmer h-3 w-32 rounded-full bg-slate-200" />
          </div>
        </div>
        <div className="md:text-right">
          <div className="shimmer ml-auto h-8 w-32 rounded-lg bg-slate-200" />
          <div className="shimmer ml-auto mt-4 h-10 w-28 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white/70 p-8 text-center shadow-sm">
      <p className="text-lg font-black text-slate-900">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm font-medium text-slate-600">{body}</p>
    </div>
  );
}
