"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-charcoal/95 backdrop-blur-xl border-b border-brand-border shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="section-pad flex items-center justify-between h-16 md:h-17.5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-9 rounded-sm bg-brand-steel flex items-center justify-center shadow-steel-glow group-hover:scale-105 transition-transform duration-200 overflow-hidden">
              <Image
                src="/logos/logo.jpg"
                alt="Nexcool Logo"
                width={48}
                height={36}
                className="object-fill w-full h-full"
              />
            </div>
            <span className="font-display font-bold text-[17px] text-brand-white tracking-tight">
              Nex<span className="text-brand-steel">cool</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? "text-brand-white bg-brand-surface"
                    : "text-brand-muted hover:text-brand-white hover:bg-brand-surface/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-white transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">{COMPANY.phoneDisplay}</span>
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
              Get a Quote
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-brand-muted hover:text-brand-white hover:bg-brand-surface transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        {/* Drawer */}
        <div
          className={`absolute top-16 left-0 right-0 bg-brand-charcoal border-b border-brand-border shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
            menuOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div className="section-pad py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? "text-brand-white bg-brand-surface border border-brand-border"
                    : "text-brand-muted hover:text-brand-white hover:bg-brand-surface/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-brand-border flex flex-col gap-2">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-brand-muted hover:text-brand-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phoneDisplay}
              </a>
              <Link href="/contact" className="btn-primary justify-center">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
