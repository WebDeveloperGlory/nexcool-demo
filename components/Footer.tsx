"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const PRODUCT_LINKS = [
  { href: "/products?cat=display", label: "Meat Display Freezers" },
  { href: "/products?cat=freezers", label: "Commercial Deep Freezers" },
  { href: "/products?cat=coldrooms", label: "Walk-In Cold Rooms" },
  { href: "/products?cat=butchery", label: "Bandsaw Machines" },
  { href: "/products?cat=ac", label: "AC Systems" },
];

const SERVICE_LINKS = [
  { href: "/services", label: "Cold Room Installation" },
  { href: "/services", label: "Refrigeration Repairs" },
  { href: "/services", label: "AC Installation & Repair" },
  { href: "/services", label: "Equipment Supply" },
];

const waGeneral = `${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool! I'd like to get more information about your equipment and services.")}`;

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-border">
      {/* Top strip — emergency callout */}
      <div className="border-b border-brand-border bg-brand-steel/5">
        <div className="section-pad py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse-slow shrink-0" />
            <span className="text-xs font-semibold text-brand-success tracking-wide uppercase">
              24/7 Emergency Repairs Available
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-xs font-medium text-brand-muted hover:text-brand-white transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:text-[#1fb956] transition-colors duration-200"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="section-pad py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand col */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-12 h-9 rounded-sm bg-brand-steel flex items-center justify-center shadow-steel-glow group-hover:scale-105 transition-transform duration-200 overflow-hidden">
                <Image
                  src="/logos/logo.jpg"
                  alt="Nexcool Logo"
                  width={48}
                  height={36}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="font-display font-bold text-[17px] text-brand-white tracking-tight">
                Nex<span className="text-brand-steel">cool</span>
              </span>
            </Link>

            <p className="text-sm text-brand-muted leading-relaxed">
              Zimbabwe&apos;s trusted manufacturer of commercial butchery and
              refrigeration equipment. Built locally. Serviced locally.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-start gap-3 text-sm text-brand-muted hover:text-brand-white transition-colors duration-200 group"
              >
                <Phone className="w-4 h-4 text-brand-steel shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-start gap-3 text-sm text-brand-muted hover:text-brand-white transition-colors duration-200 group"
              >
                <Mail className="w-4 h-4 text-brand-steel shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                {COMPANY.email}
              </a>
              <div className="flex items-start gap-3 text-sm text-brand-muted">
                <MapPin className="w-4 h-4 text-brand-steel shrink-0 mt-0.5" />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-muted mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-brand-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-brand-steel transition-all duration-200 overflow-hidden" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-muted mb-5">
              Products
            </h3>
            <ul className="flex flex-col gap-3">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-brand-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-brand-steel transition-all duration-200 overflow-hidden" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + CTA */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-muted mb-5">
                Services
              </h3>
              <ul className="flex flex-col gap-3">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-muted hover:text-brand-white transition-colors duration-200 flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-brand-steel transition-all duration-200 overflow-hidden" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* WhatsApp CTA card */}
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/15 hover:border-[#25D366]/40 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-2">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <ArrowUpRight className="w-4 h-4 text-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </div>
              <div className="text-sm font-semibold text-brand-white mb-0.5">
                Chat on WhatsApp
              </div>
              <div className="text-xs text-brand-muted">
                We typically respond within minutes
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border">
        <div className="section-pad py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-brand-muted">
            © {new Date().getFullYear()} Nexcool Refrigeration. All rights
            reserved.
          </p>
          <p className="text-xs text-brand-muted">{COMPANY.address}</p>
        </div>
      </div>
    </footer>
  );
}
