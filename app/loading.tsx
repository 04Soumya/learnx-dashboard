export default function Loading() {
  return (
    <main className="flex min-h-screen bg-[#0A0A0F] text-white">

      <aside
        className="
        hidden
        w-72
        border-r
        border-white/[0.05]
        bg-[#111827]/70
        p-6
        md:flex
        "
      >
        <div className="flex w-full flex-col">

          <div
            className="
            mb-12
            h-10
            w-32
            animate-pulse
            rounded-xl
            bg-white/[0.04]
            "
          />

          <div className="space-y-3">

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="
                h-12
                animate-pulse
                rounded-2xl
                bg-white/[0.04]
                "
              />

            ))}

          </div>

        </div>
      </aside>

      <section className="flex-1 p-4 md:p-6 lg:p-10">

        <div
          className="
          mb-8
          flex
          animate-pulse
          items-center
          justify-between
          rounded-[28px]
          border
          border-white/[0.05]
          bg-[#111827]/70
          p-6
          "
        >

          <div className="space-y-3">

            <div className="h-4 w-24 rounded bg-white/[0.04]" />

            <div className="h-8 w-48 rounded bg-white/[0.04]" />

          </div>

          <div className="h-12 w-12 rounded-full bg-white/[0.04]" />

        </div>

        <div
          className="
          mb-8
          animate-pulse
          rounded-[32px]
          border
          border-white/[0.05]
          bg-[#111827]/70
          p-8
          "
        >

          <div className="mb-4 h-5 w-40 rounded bg-white/[0.04]" />

          <div className="mb-3 h-12 w-2/3 rounded bg-white/[0.04]" />

          <div className="h-12 w-40 rounded-2xl bg-white/[0.04]" />

        </div>

        <div
          className="
          grid
          grid-cols-1
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
          "
        >

          {[1, 2, 3].map((item) => (

            <div
              key={item}
              className="
              animate-pulse
              rounded-[28px]
              border
              border-white/[0.05]
              bg-[#161B26]/80
              p-6
              "
            >

              <div className="mb-6 h-12 w-12 rounded-2xl bg-white/[0.04]" />

              <div className="mb-4 h-5 w-24 rounded bg-white/[0.04]" />

              <div className="mb-8 h-8 w-2/3 rounded bg-white/[0.04]" />

              <div className="mb-3 h-4 w-full rounded bg-white/[0.04]" />

              <div className="h-2 rounded-full bg-white/[0.04]" />

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}