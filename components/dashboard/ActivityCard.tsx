"use client";

import { motion } from "framer-motion";

export default function ActivityCard() {

  const activityData = [
    true,false,true,true,false,false,true,
    false,true,true,false,true,false,false,
    true,true,false,true,true,false,true,
  ];

  return (

    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
      }}
      className="rounded-[32px] border border-white/[0.05] bg-[#111827]/70 p-8 backdrop-blur-xl"
    >

      <div className="mb-8 flex items-center justify-between">

        <div>

          <p className="text-sm text-[#6B7280]">
            Activity
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F3F4F6]">

            Learning Heatmap

          </h2>

        </div>

        <p className="text-sm text-[#6B7280]">
          Last 35 days
        </p>

      </div>

      <div className="grid grid-cols-7 gap-3">

        {activityData.map((active, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: index * 0.03,
            }}
            className={`aspect-square rounded-md ${
              active
                ? "bg-[#4F8CFF]/50"
                : "bg-white/[0.03]"
            }`}
          />

        ))}

      </div>

    </motion.section>
  );
}