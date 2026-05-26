"use client";

import { useState } from "react";

import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Menu,
  X,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  LayoutGroup,
} from "framer-motion";

export default function Sidebar() {

  const [open, setOpen] = useState(false);

  const [activeTab, setActiveTab] =
    useState("Dashboard");

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Courses",
      icon: BookOpen,
    },
    {
      label: "Analytics",
      icon: BarChart3,
    },
  ];

  return (

    <>

      {/* MOBILE MENU BUTTON */}

      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="
        fixed
        left-4
        top-4
        z-50
        rounded-2xl
        border
        border-white/[0.05]
        bg-[#111827]/80
        p-3
        backdrop-blur-xl
        transition-all
        duration-300
        hover:bg-white/[0.04]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#4F8CFF]/30
        md:hidden
        "
      >

        <Menu
          size={20}
          className="text-[#F3F4F6]"
        />

      </button>

      {/* DESKTOP / TABLET SIDEBAR */}

      <aside
        className="
        hidden
        w-[88px]
        flex-col
        border-r
        border-white/[0.05]
        bg-[#111827]/70
        backdrop-blur-xl
        xl:w-72
        md:flex
        "
      >

        <div className="flex h-full flex-col p-4 xl:p-6">

          {/* Logo */}

          <div
            className="
            mb-12
            flex
            items-center
            justify-center
            xl:justify-start
            "
          >

            <h1
              className="
              text-2xl
              font-semibold
              tracking-tight
              text-[#F3F4F6]
              "
            >
              <span className="xl:hidden">
                LX
              </span>

              <span className="hidden xl:block">
                LearnX
              </span>

            </h1>

          </div>

          {/* Navigation */}

          <LayoutGroup>

            <nav className="flex flex-col gap-2">

              {navItems.map((item) => {

                const Icon = item.icon;

                const isActive =
                  activeTab === item.label;

                return (

                  <button
                    key={item.label}
                    onClick={() =>
                      setActiveTab(item.label)
                    }
                    className={`
                    relative
                    flex
                    items-center
                    justify-center
                    gap-3
                    overflow-hidden
                    rounded-2xl
                    px-4
                    py-3
                    text-sm
                    transition-all
                    duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#4F8CFF]/30
                    xl:justify-start
                    ${
                      isActive
                        ? "text-[#F3F4F6]"
                        : "text-[#9CA3AF] hover:bg-white/[0.03] hover:text-[#F3F4F6]"
                    }
                    `}
                  >

                    {/* Active Animated Pill */}

                    {isActive && (

                      <motion.div
                        layoutId="active-pill"
                        className="
                        absolute
                        inset-0
                        rounded-2xl
                        border
                        border-white/[0.06]
                        bg-white/[0.04]
                        "
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 24,
                        }}
                      />

                    )}

                    {/* Icon */}

                    <span className="relative z-10">

                      <Icon size={18} />

                    </span>

                    {/* Label */}

                    <span
                      className="
                      relative
                      z-10
                      hidden
                      xl:block
                      "
                    >
                      {item.label}
                    </span>

                  </button>

                );

              })}

            </nav>

          </LayoutGroup>

          {/* Footer User Card */}

          <div className="mt-auto">

            <div
              className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-white/[0.05]
              bg-white/[0.02]
              p-3
              xl:justify-start
              "
            >

              {/* Avatar */}

              <div
                className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-[#1A2233]
                text-sm
                font-medium
                text-[#F3F4F6]
                "
              >
                S
              </div>

              {/* User Info */}

              <div className="hidden xl:block">

                <p
                  className="
                  text-sm
                  text-[#F3F4F6]
                  "
                >
                  Soumya
                </p>

                <p
                  className="
                  text-xs
                  text-[#6B7280]
                  "
                >
                  Premium Plan
                </p>

              </div>

            </div>

          </div>

        </div>

      </aside>

      {/* MOBILE DRAWER */}

      <AnimatePresence>

        {open && (

          <>

            {/* Backdrop */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 0.2,
              }}
              onClick={() => setOpen(false)}
              className="
              fixed
              inset-0
              z-40
              bg-black/50
              backdrop-blur-sm
              md:hidden
              "
            />

            {/* Drawer */}

            <motion.aside
              initial={{
                x: -320,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: -320,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 24,
              }}
              className="
              fixed
              left-0
              top-0
              z-50
              flex
              h-full
              w-72
              flex-col
              border-r
              border-white/[0.05]
              bg-[#111827]
              p-6
              md:hidden
              "
            >

              {/* Mobile Header */}

              <div
                className="
                mb-12
                flex
                items-center
                justify-between
                "
              >

                <h1
                  className="
                  text-2xl
                  font-semibold
                  tracking-tight
                  text-[#F3F4F6]
                  "
                >
                  LearnX
                </h1>

                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="
                  rounded-xl
                  border
                  border-white/[0.05]
                  p-2
                  transition
                  hover:bg-white/[0.04]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#4F8CFF]/30
                  "
                >

                  <X
                    size={18}
                    className="text-[#F3F4F6]"
                  />

                </button>

              </div>

              {/* Mobile Navigation */}

              <LayoutGroup>

                <nav className="flex flex-col gap-2">

                  {navItems.map((item) => {

                    const Icon = item.icon;

                    const isActive =
                      activeTab === item.label;

                    return (

                      <button
                        key={item.label}
                        onClick={() => {
                          setActiveTab(item.label);
                          setOpen(false);
                        }}
                        className={`
                        relative
                        flex
                        items-center
                        gap-3
                        overflow-hidden
                        rounded-2xl
                        px-4
                        py-3
                        text-left
                        text-sm
                        transition-all
                        duration-300
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#4F8CFF]/30
                        ${
                          isActive
                            ? "text-[#F3F4F6]"
                            : "text-[#9CA3AF] hover:bg-white/[0.03] hover:text-[#F3F4F6]"
                        }
                        `}
                      >

                        {/* Active Pill */}

                        {isActive && (

                          <motion.div
                            layoutId="active-pill-mobile"
                            className="
                            absolute
                            inset-0
                            rounded-2xl
                            border
                            border-white/[0.06]
                            bg-white/[0.04]
                            "
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 24,
                            }}
                          />

                        )}

                        <span className="relative z-10">

                          <Icon size={18} />

                        </span>

                        <span className="relative z-10">

                          {item.label}

                        </span>

                      </button>

                    );

                  })}

                </nav>

              </LayoutGroup>

            </motion.aside>

          </>

        )}

      </AnimatePresence>

    </>

  );
}