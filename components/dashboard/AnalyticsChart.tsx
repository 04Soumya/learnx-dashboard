"use client";

import {
  motion,
} from "framer-motion";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const chartData = [
  {
    day: "Mon",
    hours: 2.4,
  },
  {
    day: "Tue",
    hours: 3.1,
  },
  {
    day: "Wed",
    hours: 1.8,
  },
  {
    day: "Thu",
    hours: 3.4,
  },
  {
    day: "Fri",
    hours: 2.8,
  },
  {
    day: "Sat",
    hours: 4.1,
  },
  {
    day: "Sun",
    hours: 3.2,
  },
];

export default function AnalyticsChart() {

  return (

    <motion.section

      initial={{
        opacity: 0,
        y: 20,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.5,
      }}

      className="
      overflow-hidden
      rounded-[32px]
      border
      border-white/[0.05]
      bg-[#111827]/70
      p-6
      backdrop-blur-xl
      "
    >

      {/* Header */}

      <div
        className="
        mb-8
        flex
        items-center
        justify-between
        "
      >

        <div>

          <p
            className="
            mb-2
            text-sm
            text-[#6B7280]
            "
          >
            Analytics
          </p>

          <h2
            className="
            text-2xl
            font-semibold
            tracking-tight
            text-[#F3F4F6]
            "
          >
            Learning Activity
          </h2>

        </div>

        <div
          className="
          rounded-full
          border
          border-white/[0.05]
          bg-white/[0.03]
          px-4
          py-2
          text-sm
          text-[#9CA3AF]
          "
        >
          Weekly
        </div>

      </div>

      {/* Chart Container */}

      <div className="h-[320px] w-full">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 0,
              left: -20,
              bottom: 0,
            }}
          >

            {/* Gradient */}

            <defs>

              <linearGradient
                id="learningGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#4F8CFF"
                  stopOpacity={0.35}
                />

                <stop
                  offset="100%"
                  stopColor="#4F8CFF"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            {/* X Axis */}

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#6B7280",
                fontSize: 12,
              }}
            />

            {/* Tooltip */}

            <Tooltip
              cursor={{
                stroke: "#4F8CFF",
                strokeOpacity: 0.2,
              }}
              contentStyle={{
                background: "#111827",
                border:
                  "1px solid rgba(255,255,255,0.05)",
                borderRadius: "16px",
                color: "#F3F4F6",
              }}
              labelStyle={{
                color: "#F3F4F6",
              }}
            />

            {/* Area */}

            <Area
              type="monotone"
              dataKey="hours"
              stroke="#4F8CFF"
              strokeWidth={2}
              fill="url(#learningGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </motion.section>

  );
}