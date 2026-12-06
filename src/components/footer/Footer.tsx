import { Infinity, ArrowUpRight, ArrowUp } from "lucide-react";
import { FooterArt } from "./FooterArt";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#efe6d5] dark:bg-[#161310] text-[#1a1613] dark:text-[#efe6d5] overflow-hidden transition-colors duration-300">
      {/* Top CTA Strip on pure home-page background */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-14 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-[#1a1613]/12 dark:border-[#efe6d5]/12">
          <p
            className="text-2xl sm:text-3xl tracking-tight text-[#1a1613] dark:text-[#efe6d5]"
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
            }}
          >
            Have a project in mind?
          </p>
          <a
            href="mailto:hello@ynz.studio?subject=Project%20Inquiry%20-%20ynzstudio"
            className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-tight transition-all duration-200 bg-[#1a1613] text-[#efe6d5] hover:bg-black dark:bg-[#efe6d5] dark:text-[#161310] dark:hover:bg-white shadow-sm self-start sm:self-auto"
          >
            <span>Book a free call</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Artwork + 4-Column Content + Bottom Black Fade */}
      <div className="relative w-full min-h-[560px] sm:min-h-[620px] flex flex-col justify-between">
        <FooterArt />

        {/* 4-Column Grid */}
        <div className="relative z-40 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-8 pb-52 sm:pb-64 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          {/* Column 1: Logo + tagline + social icons */}
          <div className="col-span-2 md:col-span-1 flex flex-col justify-between gap-5">
            <div>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-[#1a1613] dark:text-[#efe6d5] hover:opacity-80 transition-opacity"
              >
                <Infinity className="w-5 h-5" strokeWidth={2.2} />
                <span>ynzstudio</span>
              </a>
              <p className="mt-2.5 text-sm text-[#3d3326] dark:text-[#d6c8b4] leading-relaxed max-w-[220px]">
                AI-native products for ambitious founders.
              </p>
            </div>

            <div className="flex items-center gap-4 text-[#3d3326] dark:text-[#d6c8b4]">
              <a
                href="https://x.com/Iamkaifyyy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ynzstudio on X"
                className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/iamkaifyyy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ynzstudio on LinkedIn"
                className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://github.com/iamkaifyyy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ynzstudio on GitHub"
                className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <nav aria-label="Quick links">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1a1613] dark:text-[#efe6d5]">
              Quick links
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#3d3326] dark:text-[#d6c8b4]">
              <li>
                <a href="#" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#anatomy" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  System Anatomy
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3: Services */}
          <nav aria-label="Services">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1a1613] dark:text-[#efe6d5]">
              Services
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#3d3326] dark:text-[#d6c8b4]">
              <li>
                <a href="#services" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  AI-Native Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors">
                  0 → 1 MVP Sprints
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1a1613] dark:text-[#efe6d5]">
              Contact
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#3d3326] dark:text-[#d6c8b4]">
              <li>
                <a
                  href="mailto:hello@ynz.studio"
                  className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors"
                >
                  hello@ynz.studio
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>India · Remote Worldwide</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar on Pure Black */}
        <div className="relative z-40 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-8 pb-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#b5b5b5]">
          <p>&copy; {currentYear} ynzstudio</p>

          <div className="flex items-center gap-2">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy
            </a>
            <span aria-hidden="true">·</span>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
