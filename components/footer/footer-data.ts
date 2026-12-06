export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  heading: string;
  ariaLabel: string;
  links: readonly FooterLink[];
}

export type SocialPlatform = "linkedin" | "instagram" | "spotify" | "youtube";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    heading: "COMPANY",
    ariaLabel: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Gallery", href: "/gallery" },
      { label: "Magazines", href: "/magazines" },
    ],
  },
  {
    heading: "LEGAL",
    ariaLabel: "Legal",
    links: [
      { label: "Terms and conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Security", href: "/security" },
    ],
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    platform: "linkedin",
    label: "The Art Ledger on LinkedIn",
    href: "https://www.linkedin.com",
  },
  {
    platform: "instagram",
    label: "The Art Ledger on Instagram",
    href: "https://www.instagram.com",
  },
  {
    platform: "spotify",
    label: "The Art Ledger on Spotify",
    href: "https://open.spotify.com",
  },
  {
    platform: "youtube",
    label: "The Art Ledger on YouTube",
    href: "https://www.youtube.com",
  },
] as const;
