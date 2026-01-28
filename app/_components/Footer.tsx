import { CPDetail, MenuItem } from "../../types/cms";
import { useQuery } from "@apollo/client";
import Link from "next/link";
import { GET_CMS_MENU_LIST } from "../../graphql/queries";
import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Twitter,
  Youtube,
} from "lucide-react";

const STATIC_FOOTER_TERMS: { label: string; href: string }[] = [
  { label: "Accessibility Statement", href: "/legal" },
  { label: "Cookie Policy", href: "/legal" },
  { label: "Privacy Policy", href: "/legal" },
  { label: "Gift Cards Terms & Conditions", href: "/legal" },
];

const STATIC_WORLD: { label: string; href: string }[] = [
  { label: "About Us", href: "/about" },
  { label: "Developers", href: "/about" },
  { label: "Careers", href: "/about" },
  { label: "Media", href: "/about" },
];

export default function Footer({ cpDetail }: { cpDetail: CPDetail }) {
  const { data } = useQuery(GET_CMS_MENU_LIST, {
    variables: {
      clientPortalId: cpDetail._id,
      kind: "footer",
    },
  });

  const menus = data?.cmsMenuList || [];

  return (
    <footer className="mt-16 border-t border-border bg-background">
      {/* Newsletter band */}
      <div className="border-b border-border bg-background">
        <div className="rw-container py-10 md:py-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Stay connected to the world of {cpDetail?.name || "Rosewood"}
            </h3>
            <button type="button" className="rw-btn-primary">
              JOIN OUR MAILING LIST
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="rw-container py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-foreground/70">
              CONTACT US
            </p>
            <div className="mt-4 space-y-2 text-sm text-foreground/80">
              {cpDetail?.externalLinks?.phones?.[0] && (
                <p>Room Reservations: {cpDetail.externalLinks.phones[0]}</p>
              )}
              {cpDetail?.externalLinks?.emails?.[0] && (
                <p>{cpDetail.externalLinks.emails[0]}</p>
              )}
              {cpDetail?.externalLinks?.address && (
                <p>{cpDetail.externalLinks.address}</p>
              )}
              <div className="pt-2">
                <Link href="/contact" className="rw-link underline underline-offset-4">
                  Global Reservation Information
                </Link>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-foreground/70">
              WORLD OF {String(cpDetail?.name || "ROSEWOOD").toUpperCase()}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {STATIC_WORLD.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="rw-link">
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Optional CMS footer menu entries (label only, static href fallback) */}
              {menus.slice(0, 2).map((menu: MenuItem) => (
                <li key={menu._id}>
                  <Link href="/about" className="rw-link">
                    {menu.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-foreground/70">
              FOLLOW US
            </p>
            <div className="mt-4 space-y-2 text-sm">
              {cpDetail?.externalLinks?.facebook && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.facebook}>
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
              )}
              {cpDetail?.externalLinks?.instagram && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.instagram}>
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              )}
              {cpDetail?.externalLinks?.twitter && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.twitter}>
                  <Twitter className="h-4 w-4" /> Twitter
                </a>
              )}
              {cpDetail?.externalLinks?.linkedin && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.linkedin}>
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              )}
              {cpDetail?.externalLinks?.youtube && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.youtube}>
                  <Youtube className="h-4 w-4" /> YouTube
                </a>
              )}
              {cpDetail?.externalLinks?.whatsapp && (
                <a className="rw-link inline-flex items-center gap-2" href={cpDetail.externalLinks.whatsapp}>
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-foreground/70">
              TERMS
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {STATIC_FOOTER_TERMS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="rw-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="rw-container py-10">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-xs text-foreground/60">
              {cpDetail?.copyright || ""}
            </div>
            <div className="text-5xl font-black tracking-tight text-foreground/80">
              RW
            </div>
            <div className="text-xs text-foreground/60">
              {cpDetail?.name || "Rosewood"} Hotel Group © {new Date().getFullYear()}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
