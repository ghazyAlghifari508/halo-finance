const STATS = [
  { value: "$2.4B", label: "Total value locked" },
  { value: "8.7%", label: "Average APY" },
  { value: "180K+", label: "Active holders" },
  { value: "42M", label: "Transactions settled" },
]

export function StatsSection() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-24">
      <div className="max-w-[88rem] mx-auto">
        <div
          className="rounded-3xl p-10 md:p-16"
          style={{ backgroundColor: "#2B2644" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-end">
            <div>
              <p className="text-white/50 text-sm mb-3">By the numbers</p>
              <h2
                className="text-white text-5xl md:text-6xl font-medium leading-none text-balance"
                style={{ letterSpacing: "-0.04em" }}
              >
                Trusted at
                <br />
                scale.
              </h2>
            </div>
            <p className="text-white/60 text-lg leading-relaxed max-w-md text-pretty md:justify-self-end">
              Real numbers from real holders. Updated continuously across every supported network and DeFi venue.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <span
                  className="text-white text-5xl md:text-6xl font-medium leading-none"
                  style={{ letterSpacing: "-0.04em" }}
                >
                  {stat.value}
                </span>
                <span className="text-white/50 text-sm md:text-base">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
