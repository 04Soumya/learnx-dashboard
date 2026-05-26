import Sidebar from "../components/sidebar/Sidebar";
import Topbar from "../components/layout/Topbar";

import HeroCard from "../components/dashboard/HeroCard";
import CourseCard from "../components/dashboard/CourseCard";
import ActivityCard from "../components/dashboard/ActivityCard";

import { supabase } from "../lib/supabase";

import { Course } from "../types/course";
import AnalyticsChart from
"../components/dashboard/AnalyticsChart";

export default async function Home() {

  const {
    data: courses,
    error,
  } = await supabase
    .from("courses")
    .select("*")
    .returns<Course[]>();

  return (

    <main className="flex min-h-screen bg-[#0A0A0F] text-[#F3F4F6]">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <section className="flex-1 p-4 md:p-6 lg:p-10">

        <Topbar />

        <div className="grid gap-8">

          {/* Hero Section */}

          <HeroCard />

          {/* Error State */}

          {error && (

            <div
              className="
              rounded-[28px]
              border
              border-red-500/20
              bg-red-500/10
              p-8
              "
            >

              <h2
                className="
                mb-2
                text-2xl
                font-semibold
                "
              >

                Failed to load courses

              </h2>

              <p className="text-[#9CA3AF]">

                Please try again later.

              </p>

            </div>

          )}

          {/* Empty State */}

          {!error &&
            courses?.length === 0 && (

            <div
              className="
              rounded-[28px]
              border
              border-white/[0.05]
              bg-[#111827]/70
              p-10
              text-center
              backdrop-blur-xl
              "
            >

              <h2
                className="
                mb-3
                text-2xl
                font-semibold
                text-[#F3F4F6]
                "
              >

                No courses found

              </h2>

              <p className="text-[#9CA3AF]">

                Add courses in Supabase to begin.

              </p>

            </div>

          )}

          {/* Courses Grid */}

          {!error &&
            courses &&
            courses.length > 0 && (

            <div
              className="
              grid
              grid-cols-1
              gap-8
              md:grid-cols-2
              xl:grid-cols-3
              "
            >

              {courses.map((course) => (

                <CourseCard
                  key={course.id}
                  title={course.title}
                  progress={course.progress}
                  icon_name={course.icon_name}
                />

              ))}

            </div>

          )}

          {/* Activity Section */}
          <AnalyticsChart />

          <ActivityCard />

        </div>

      </section>

    </main>
  );
}