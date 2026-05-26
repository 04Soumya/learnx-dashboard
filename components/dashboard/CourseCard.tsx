"use client";

import { motion } from "framer-motion";

import {
  Code2,
  Rocket,
  Sparkles,
} from "lucide-react";

import { Course } from "../../types/course";

const iconMap = {
  Code2: Code2,
  Rocket: Rocket,
  Sparkles: Sparkles,
};

export default function CourseCard({
  title,
  progress,
  icon_name,
}: Pick<
  Course,
  "title" |
  "progress" |
  "icon_name"
>) {

  const Icon =
    iconMap[
      icon_name as keyof typeof iconMap
    ];

  return (

    <motion.article
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
  y: -4,
}}

whileTap={{
  scale: 0.98,
}}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 20,
      }}
      className="
      group
      relative
      overflow-hidden
      focus-within:ring-2
focus-within:ring-[#4F8CFF]/30
      rounded-[28px]
      border
      border-white/[0.05]
      bg-[#161B26]/80
      p-6
      backdrop-blur-xl
      "
    >

      {/* Ambient Gradient */}

      <div
        className="
        absolute
        inset-0
        bg-[radial-gradient(circle_at_top_left,rgba(79,140,255,0.08),transparent_40%)]
        opacity-0
        transition
        duration-500
        group-hover:opacity-100
        "
      />

      {/* Content */}

      <div className="relative z-10">

        {/* Icon */}

        <div
          className="
          mb-6
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          border
          border-white/[0.05]
          bg-white/[0.03]
          "
        >

          {Icon && (

            <Icon
              size={22}
              className="text-[#4F8CFF]"
            />

          )}

        </div>

        {/* Label */}

        <p
          className="
          mb-3
          text-sm
          text-[#6B7280]
          "
        >
          Course
        </p>

        {/* Title */}

        <h3
          className="
          mb-8
          text-2xl
          font-semibold
          tracking-tight
          text-[#F3F4F6]
          "
        >
          {title}
        </h3>

        {/* Progress Row */}

        <div
          className="
          mb-3
          flex
          items-center
          justify-between
          "
        >

          <span
            className="
            text-sm
            text-[#9CA3AF]
            "
          >
            Progress
          </span>

          <span
            className="
            text-sm
            text-[#F3F4F6]
            "
          >
            {progress}%
          </span>

        </div>

        {/* Progress Track */}

        <div
          className="
          h-2
          overflow-hidden
          rounded-full
          bg-white/[0.04]
          "
        >

          {/* Progress Fill */}

          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="
            h-full
            rounded-full
            bg-[#4F8CFF]
            "
          />

        </div>

      </div>

    </motion.article>
  );
}