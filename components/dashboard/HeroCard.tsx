"use client";

import { motion } from "framer-motion";

export default function HeroCard() {

  return (

    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
      }}
      className="relative overflow-hidden rounded-[32px] border border-white/[0.05] bg-[#111827]/80 p-8 backdrop-blur-xl"
    >

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,140,255,0.12),transparent_35%)]" />

      <div className="relative z-10">

        <p className="mb-3 text-sm text-[#6B7280]">
          Daily learning streak
        </p>

        <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#F3F4F6] md:text-5xl">

          Continue building
          the future of learning.

        </h2>

        <div className="mt-8 flex items-center gap-4">

          <button className="rounded-2xl bg-[#4F8CFF] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90">

            Resume Learning

          </button>

          <p className="text-sm text-[#9CA3AF]">
            18 day streak
          </p>

        </div>

      </div>

    </motion.section>
  );
}