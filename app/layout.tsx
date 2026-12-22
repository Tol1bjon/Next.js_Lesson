import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js урок",
  description: "Что такое Next.js и зачем он нужен",
};

function NextLogo() {
  return (
    <svg viewBox="0 0 180 180" width="36" height="36" aria-hidden="true">
      <mask id="next-logo-mask" maskUnits="userSpaceOnUse">
        <circle cx="90" cy="90" r="90" fill="white" />
      </mask>
      <g mask="url(#next-logo-mask)">
        <circle cx="90" cy="90" r="90" fill="black" />
        <path
          d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
          fill="url(#next-logo-fade)"
        />
        <rect x="115" y="54" width="12" height="72" fill="url(#next-logo-bar)" />
      </g>
      <defs>
        <linearGradient id="next-logo-fade" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="next-logo-bar" x1="121" y1="54" x2="120.8" y2="106.9" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const links = [
  { href: "/", label: "Главная" },
  { href: "/Routing", label: "Роутинг" },
  { href: "/Rendering", label: "Рендеринг" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="ambient" aria-hidden="true" />

        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/45 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5">
            <Link href="/" className="flex items-center gap-3 text-white">
              <span className="logo-mark grid size-9 place-items-center overflow-hidden rounded-full">
                <NextLogo />
              </span>
              <span className="text-sm font-semibold tracking-tight">Next.js</span>
            </Link>

            <nav className="flex items-center gap-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="nav-link text-sm">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
