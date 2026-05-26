"use client";

import { motion } from "framer-motion";

export default function Topbar() {

  return (

    <motion.header
      initial={{
        opacity: 0,
        y: -12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
      mb-8
      mt-16
      flex
      items-center
      justify-between
      rounded-[28px]
      border
      border-white/[0.05]
      bg-[#111827]/70
      p-6
      backdrop-blur-xl
      md:mt-0
      "
    >

      {/* LEFT SECTION */}

      <div>

        <p
          className="
          text-sm
          text-[#6B7280]
          "
        >
          Welcome back
        </p>

        <h1
          className="
          mt-1
          text-3xl
          font-semibold
          tracking-tight
          text-[#F3F4F6]
          "
        >
          Soumya 👋
        </h1>

      </div>

      {/* RIGHT SECTION */}

      <div className="flex items-center gap-4">

        <button
          className="
          rounded-2xl
          border
          border-white/[0.05]
          bg-white/[0.03]
          px-5
          py-2
          text-sm
          text-[#F3F4F6]
          transition
          hover:bg-white/[0.05]
          "
        >

          Upgrade

        </button>

        <div
          className="
          h-11
          w-11
          rounded-full
          border
          border-white/[0.05]
          bg-[#1A2233]
          "
        />

      </div>

    </motion.header>
  );
}