"use client"

import { ArrowRight } from "lucide-react"
import { LogoIcon } from "./logo-icon"

const FOOTER_GROUPS = [
  {
    title: "Product",
    links: ["USD Halo", "Rewards", "Reserves", "Roadmap"],
  },
  {
    title: "Developers",
    links: ["Documentation", "API", "GitHub", "Audits"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press kit", "Contact"],
  },
]

export function CtaFooterSection() {
  return (
    <section className="bg-[#F5F5F5] px-6 pb-6">
      <div className="max-w-[88rem] mx-auto">
        {/* CTA card */}
        <div
          className="relative rounded-3xl overflow-hidden p-10 md:p-16"
          style={{ backgroundColor: "#2B2644" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
            <div>
              <h2
                className="text-white text-5xl md:text-7xl font-medium leading-[0.95] mb-6 text-balance"
                style={{ letterSpacing: "-0.04em" }}
              >
                Put your
                <br />
                dollars to work.
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md text-pretty">
                Join thousands earning passively with USD Halo. It takes less than a minute to get started.
              </p>
            </div>

            <form
              className="flex flex-col gap-3 md:justify-self-end w-full md:max-w-md"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex items-center gap-2 bg-white rounded-full p-1.5">
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent px-5 py-2 text-black placeholder:text-black/40 outline-none text-base"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-black text-white text-sm md:text-base font-medium pl-5 pr-1.5 py-1.5 rounded-full hover:bg-black/85 transition-colors"
                >
                  <span>Get early access</span>
                  <span className="bg-white rounded-full p-1.5">
                    <ArrowRight className="w-4 h-4 text-black" />
                  </span>
                </button>
              </div>
              <p className="text-white/40 text-xs leading-relaxed pl-2">
                By subscribing, you agree to receive product updates. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-20 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-8 mb-16">
            <div className="col-span-2 md:col-span-4">
              <div className="flex items-center gap-2 mb-5">
                <LogoIcon className="w-7 h-7 text-black" />
                <span
                  className="text-black text-xl font-medium"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Halo
                </span>
              </div>
              <p className="text-black/60 text-sm leading-relaxed max-w-xs text-pretty">
                The automated, reward-powered digital dollar built for native passive earnings.
              </p>
            </div>

            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="md:col-span-2">
                <h4 className="text-black/40 text-xs uppercase mb-4" style={{ letterSpacing: "0.12em" }}>
                  {group.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-black text-sm hover:text-black/60 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="md:col-span-2">
              <h4 className="text-black/40 text-xs uppercase mb-4" style={{ letterSpacing: "0.12em" }}>
                Social
              </h4>
              <ul className="flex flex-col gap-3">
                {["Twitter", "Discord", "Telegram", "Mirror"].map((s) => (
                  <li key={s}>
                    <a href="#" className="text-black text-sm hover:text-black/60 transition-colors">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-black/10">
            <p className="text-black/50 text-sm">© 2026 Halo Labs. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-black/50 text-sm hover:text-black transition-colors">
                Privacy
              </a>
              <a href="#" className="text-black/50 text-sm hover:text-black transition-colors">
                Terms
              </a>
              <a href="#" className="text-black/50 text-sm hover:text-black transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
