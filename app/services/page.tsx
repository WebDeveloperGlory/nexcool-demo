"use client";

import Link from "next/link";
import {
  Thermometer,
  Wrench,
  Wind,
  Package,
  ArrowRight,
  MessageCircle,
  Mail,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES, COMPANY } from "@/lib/data";
import type { LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Thermometer,
  Wrench,
  Wind,
  Package,
};

const PROCESS = [
  {
    step: "01",
    title: "Get in Touch",
    body: "Call, WhatsApp, or email us with your requirement. We respond fast — usually within the hour.",
  },
  {
    step: "02",
    title: "Site Assessment",
    body: "We visit your site (or assess remotely) to understand your exact needs, space, and power setup.",
  },
  {
    step: "03",
    title: "Quote & Confirm",
    body: "You receive a clear, itemised quote. No hidden costs. Confirm and we lock in your installation date.",
  },
  {
    step: "04",
    title: "Install & Commission",
    body: "Our technicians install, commission, and test everything on-site. We don't leave until it's running perfectly.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function buildWA(service: string) {
  const msg = `Hi Nexcool! I'd like to enquire about your *${service}* service.\n\nPlease get in touch so we can discuss my requirements.`;
  return `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function buildEmail(service: string) {
  const subject = encodeURIComponent(`Service Enquiry — ${service}`);
  const body = encodeURIComponent(
    `Hello Nexcool,\n\nI would like to enquire about your ${service} service.\n\nPlease contact me to discuss my requirements.\n\nThank you.`,
  );
  return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
}

export default function ServicesPage() {
  return (
    <div className="bg-brand-charcoal min-h-screen">
      {/* ── PAGE HERO ─────────────────────────────────────────────── */}
      <div className="relative pt-28 pb-20 section-pad overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-steel/40 to-transparent" />
        <div className="relative max-w-3xl">
          <div className="section-label">What We Do</div>
          <h1 className="heading-xl mb-5">
            End-to-end cold chain &amp;{" "}
            <span className="text-brand-steel">AC services</span>
          </h1>
          <p className="body-text text-base md:text-lg max-w-xl">
            From designing custom cold rooms to emergency refrigeration repairs
            — Nexcool is your single point of contact for everything cold and
            climate-controlled.
          </p>
        </div>
      </div>

      {/* ── SERVICES GRID ─────────────────────────────────────────── */}
      <section className="section-pad py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Package;
            return (
              <motion.div
                key={service.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="card-base p-8 flex flex-col gap-5 group hover:border-brand-steel/30 transition-all duration-300"
              >
                {/* Icon + title */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-steel/10 border border-brand-steel/20 flex items-center justify-center shrink-0 group-hover:bg-brand-steel/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-brand-steel" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-xl text-brand-white leading-snug">
                      {service.title}
                    </h2>
                    <p className="text-xs font-medium text-brand-steel mt-1">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-brand-muted leading-relaxed">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="flex flex-col gap-2">
                  {service.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm text-brand-muted"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-steel shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-brand-border">
                  <a
                    href={buildWA(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp py-2.5 px-5 text-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {service.cta}
                  </a>
                  <a
                    href={buildEmail(service.title)}
                    className="btn-secondary py-2.5 px-4 text-xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────────── */}
      <section className="section-pad py-24 border-t border-brand-border bg-brand-surface/30">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">How It Works</div>
          <h2 className="heading-lg max-w-xl">Simple process, zero hassle</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map(({ step, title, body }, i) => (
            <motion.div
              key={step}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="relative"
            >
              {/* Connector line */}
              {i < PROCESS.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[calc(100%-12px)] w-[calc(100%-36px)] h-px bg-linear-to-r from-brand-border to-transparent z-0" />
              )}
              <div className="card-base p-6 relative z-10">
                <div className="font-display font-bold text-3xl text-brand-steel/20 mb-4">
                  {step}
                </div>
                <h3 className="font-display font-semibold text-[15px] text-brand-white mb-2">
                  {title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EMERGENCY BAND ────────────────────────────────────────── */}
      <section className="section-pad py-16 border-t border-brand-border">
        <div className="rounded-3xl bg-brand-surface border border-brand-steel/20 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-brand-steel/5 to-transparent" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse-slow" />
              <span className="text-xs font-semibold text-brand-success tracking-wider uppercase">
                Available Now
              </span>
            </div>
            <h2 className="heading-md mb-2">24/7 Emergency Repairs</h2>
            <p className="body-text max-w-md">
              Refrigeration failure means stock loss. We&apos;re available around the
              clock, Monday through Saturday, for emergency callouts across
              Zimbabwe.
            </p>
          </div>
          <div className="relative flex flex-col gap-3 shrink-0">
            <a
              href={`tel:${COMPANY.phone}`}
              className="btn-primary px-7 py-3.5 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Call Now — {COMPANY.phoneDisplay}
            </a>
            <a
              href={buildWA("Emergency Refrigeration Repair")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-7 py-3.5 justify-center whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Emergency
            </a>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS LINK ─────────────────────────────────────────── */}
      <section className="section-pad py-16 border-t border-brand-border text-center">
        <h2 className="heading-md mb-3">Looking for equipment instead?</h2>
        <p className="body-text mb-8 max-w-md mx-auto">
          Browse our full range of commercial refrigeration and butchery
          equipment.
        </p>
        <Link href="/products" className="btn-primary px-8 py-3.5 inline-flex">
          View All Products <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
