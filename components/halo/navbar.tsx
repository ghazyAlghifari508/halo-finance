import { LogoIcon } from "./logo-icon"

const NAV_LINKS = ["Network", "Ecosystem", "Rewards", "Help", "News"] as const

export function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-5">
      <div className="max-w-[88rem] mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-black" aria-label="Halo home">
          <LogoIcon className="w-7 h-7" />
          <span className="text-2xl font-medium tracking-tight">Halo</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-base text-gray-700 hover:text-black font-medium transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#"
          className="bg-black text-white text-base font-medium px-7 py-2.5 rounded-full hover:bg-gray-800 transition-colors duration-200"
        >
          Open Wallet
        </a>
      </div>
    </nav>
  )
}
