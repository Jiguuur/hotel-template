import Link from "next/link";
import {
  useMemo,
} from "react";
import { useParams } from "next/navigation";
import { CPDetail, MenuItem } from "../../types/cms";
import { useQuery } from "@apollo/client";
import { GET_CMS_MENU_LIST } from "../../graphql/queries";
import Image from "next/image";
import { getFileUrl } from "@/lib/utils";
import { Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const STATIC_NAV: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Posts", href: "/blog" },
  { label: "Rooms", href: "/products" },
];

export default function Header({ cpDetail }: { cpDetail: CPDetail }) {
  const params = useParams<{ id: string }>();

  const { data } = useQuery(GET_CMS_MENU_LIST, {
    variables: {
      clientPortalId: params.id || process.env.ERXES_CP_ID,
      kind: "main",
    },
  });

  const menus = data?.cmsMenuList || [];

  const cmsFallbackNav = useMemo(() => {
    // If CMS provides a menu but we want static paths, only use labels.
    // This keeps UI populated even if CMS differs, without dynamic URL building.
    const allowed = new Set(STATIC_NAV.map((i) => i.label.toLowerCase()));
    return (menus as MenuItem[])
      .filter((m) => allowed.has((m.label || "").toLowerCase()))
      .map((m) => {
        const match = STATIC_NAV.find(
          (i) => i.label.toLowerCase() === (m.label || "").toLowerCase()
        );
        return match ?? null;
      })
      .filter(Boolean) as { label: string; href: string }[];
  }, [menus]);

  const navItems = cmsFallbackNav.length ? cmsFallbackNav : STATIC_NAV;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="rw-container">
        <div className="grid h-16 grid-cols-3 items-center">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-none md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-6">
                <SheetHeader className="text-left">
                  <SheetTitle className="text-sm tracking-wide">
                    GLOBAL
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} className="rw-link">
                      {item.label}
                    </Link>
                  ))}
                  <Link href="/booking" className="rw-btn-primary w-fit">
                    RESERVE
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>

            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                className="rw-link inline-flex items-center gap-2"
              >
                GLOBAL <span className="text-xs opacity-70">▾</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="text-base font-semibold tracking-[0.22em] text-foreground"
            >
              {cpDetail.logo ? (
                <Image
                  src={getFileUrl(cpDetail.logo)}
                  alt={cpDetail.name}
                  width={120}
                  height={28}
                  className="h-6 w-auto object-contain"
                  priority
                />
              ) : (
                (cpDetail.name || "ROSEWOOD").toUpperCase()
              )}
            </Link>
          </div>

          <div className="flex items-center justify-end gap-3">
            <nav className="hidden items-center gap-8 md:flex">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rw-link">
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link href="/profile" className="hidden md:inline-flex">
              <Button variant="ghost" size="icon" className="rounded-none">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <Link href="/booking" className="hidden md:inline-flex">
              <span className="rw-btn-primary">RESERVE</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
