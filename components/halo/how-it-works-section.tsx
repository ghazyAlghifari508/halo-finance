import { Wallet, Sparkles, TrendingUp } from "lucide-react"

const STEPS = [
  {
    number: "01",
    icon: Wallet,
    title: "Mint USD Halo",
    description:
      "Deposit any supported stablecoin or fiat on-ramp and receive USD Halo at a 1:1 dollar peg in your wallet.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Stay liquid, earn passively",
    description:
      "Your tokens are routed automatically into vetted DeFi strategies. No staking, no lockups — withdraw anytime.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Watch rewards compound",
    description:
      "Yield accrues directly to your balance every block. Track real-time APY and historical performance from your dashboard.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-24">
      <div className="max-w-[88rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-end">
          <div>
            <p className="text-black/60 text-sm mb-2">How it works</p>
            <h2
              className="text-black text-5xl md:text-6xl font-medium leading-none text-balance"
              style={{ letterSpacing: "-0.04em" }}
            >
              Three steps
              <br />
              to earn.
            </h2>
          </div>
          <p className="text-black/70 text-lg leading-relaxed max-w-md text-pretty md:justify-self-end">
            From your first deposit to your first yield, USD Halo handles the heavy lifting so you can focus on what
            matters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="rounded-2xl bg-white p-8 min-h-[22rem] flex flex-col justify-between border border-black/5"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="text-black/30 text-sm font-medium tracking-wider"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    {step.number}
                  </span>
                  <span className="w-11 h-11 rounded-full bg-[#2B2644] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                </div>
                <div>
                  <h3
                    className="text-black text-2xl md:text-[28px] font-medium leading-snug mb-3 text-balance"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-black/60 text-base leading-relaxed text-pretty">{step.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
