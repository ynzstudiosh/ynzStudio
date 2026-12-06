import Link from "next/link";
import { Bebas_Neue, Inter } from "next/font/google";
import { FooterArt } from "./FooterArt";
import { NewsletterForm } from "./NewsletterForm";
import {
  FOOTER_LINK_GROUPS,
  SOCIAL_LINKS,
  type SocialPlatform,
} from "./footer-data";

const displayFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" className="fill-current stroke-none" />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.59 14.42a.62.62 0 0 1-.86.21c-2.36-1.44-5.33-1.77-8.83-.97a.62.62 0 0 1-.28-1.21c3.83-.88 7.11-.5 9.76 1.12a.62.62 0 0 1 .21.85zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.01-1.17a.78.78 0 1 1-.45-1.49c3.65-1.11 8.19-.57 11.27 1.32a.78.78 0 0 1 .26 1.08zm.1-2.84c-3.24-1.92-8.59-2.1-11.68-1.16a.93.93 0 1 1-.54-1.78c3.55-1.08 9.46-.87 13.18 1.34a.93.93 0 0 1-.96 1.6z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3z" />
        </svg>
      );
  }
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`${displayFont.variable} ${bodyFont.variable} font-sans relative w-full min-h-screen bg-black text-white overflow-hidden`}
    >
      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-6 lg:px-[100px] pt-16 lg:pt-24 pb-12">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12 lg:gap-16">
          {/* Left: Wordmark + Description */}
          <div>
            <Link
              href="/"
              className="inline-block font-display text-[45px] leading-none tracking-[0.02em] text-white uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
            >
              ART LEDGER
            </Link>
            <p className="mt-[25px] text-[18px] leading-[1.45] text-[#b5b5b5] max-w-[430px]">
              The Art Ledger (TAL) is an independent quarterly journal from
              India documenting contemporary fine art, curatorial practices, and
              creative frontiers with global aesthetic precision.
            </p>
          </div>

          {/* Right: Link Columns + Newsletter */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:items-start lg:gap-[60px] gap-x-8 gap-y-10">
            {FOOTER_LINK_GROUPS.map((group) => (
              <nav key={group.heading} aria-label={group.ariaLabel}>
                <h2 className="text-[18px] font-medium uppercase tracking-wide text-white">
                  {group.heading}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[18px] text-[#9a9a9a] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Newsletter Column */}
            <div className="col-span-2 md:col-span-1">
              <h2 className="text-[18px] font-medium uppercase tracking-wide text-white">
                NEWSLETTERS
              </h2>
              <p className="mt-5 text-[18px] text-[#9a9a9a] mb-4">
                Subscribe to get updates
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-[50px] h-px w-full bg-white/[0.12]"
          aria-hidden="true"
        />

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className="text-[#6b6b6b] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
          </div>

          <p className="text-[16px] text-[#6b6b6b] text-center sm:text-right">
            &copy; {currentYear} The Art Ledger. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Animated Baroque Artwork Layer */}
      <FooterArt />
    </footer>
  );
}
