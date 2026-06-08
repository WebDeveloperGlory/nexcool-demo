"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Shield,
  Clock,
  Zap,
  Star,
  ChevronRight,
  Thermometer,
  Wind,
  Wrench,
  Package,
} from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS, STATS, PRODUCTS, COMPANY } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

const WHY = [
  {
    icon: Shield,
    title: "Locally Manufactured",
    body: "Built in Zimbabwe for Zimbabwe's conditions — no import delays, no compatibility issues.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    body: "Breakdowns don't wait for business hours. Neither do we. Emergency callout any time.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    body: "Most repairs completed same day. New equipment delivered and commissioned within days.",
  },
  {
    icon: Star,
    title: "Proven Track Record",
    body: "Trusted by butcheries, supermarkets, and abattoirs across Zimbabwe.",
  },
];

const SERVICE_HIGHLIGHTS = [
  { icon: Thermometer, label: "Cold Rooms" },
  { icon: Package, label: "Meat Displays" },
  { icon: Wind, label: "AC Systems" },
  { icon: Wrench, label: "Repairs & Maintenance" },
];

const FEATURED = PRODUCTS.slice(0, 3);

// Product icons for fallback
const productIcons: { [key: string]: string } = {
  "Meat Display Freezer": "🥩",
  "Commercial Deep Freezer": "❄️",
  "Cold Room": "🧊",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-brand-steel fill-brand-steel" : "text-brand-border"}`}
        />
      ))}
    </div>
  );
}

function buildWhatsApp(msg: string) {
  return `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export default function HomePage() {
  const waGeneral = buildWhatsApp(
    "Hi Nexcool! I'd like to learn more about your refrigeration equipment and services.",
  );

  return (
    <div className="bg-brand-charcoal">
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background grid + gradient */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-steel/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-brand-steel/6 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative section-pad w-full pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="section-label"
            >
              Zimbabwe&apos;s Refrigeration Specialists
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="heading-xl mb-6 max-w-3xl"
            >
              Cold Equipment That{" "}
              <span className="text-brand-steel">
                Keeps Your Business Moving
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="body-text text-base md:text-lg max-w-xl mb-10"
            >
              Manufacturers of commercial butchery equipment — meat display
              freezers, deep freezers, cold rooms, bandsaws, and professional AC
              installation &amp; repair. Trusted across Zimbabwe.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="flex flex-wrap gap-3 mb-16"
            >
              <Link href="/products" className="btn-primary px-7 py-3.5">
                View Products <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-7 py-3.5"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="flex flex-wrap gap-x-10 gap-y-4"
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display font-bold text-2xl text-brand-white">
                    {s.value}
                  </div>
                  <div className="text-xs text-brand-muted mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Service chips floating bottom */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-brand-border bg-brand-surface/60 backdrop-blur-sm">
          <div className="section-pad flex items-center gap-6 overflow-x-auto py-4 scrollbar-none">
            {SERVICE_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 shrink-0 text-brand-muted hover:text-brand-white transition-colors duration-200 cursor-default"
              >
                <Icon className="w-4 h-4 text-brand-steel" />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY NEXCOOL ──────────────────────────────────────────── */}
      <section className="section-pad py-24 border-t border-brand-border">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="section-label">Why Nexcool</div>
          <h2 className="heading-lg max-w-xl">
            Built for businesses that can&apos;t afford downtime
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="card-base card-hover p-6 bg-card-shine"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-steel/10 border border-brand-steel/20 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-brand-steel" />
              </div>
              <h3 className="font-display font-semibold text-[15px] text-brand-white mb-2">
                {title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────────────────────── */}
      <section className="section-pad py-24 border-t border-brand-border bg-brand-surface/30">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <div className="section-label">Our Equipment</div>
            <h2 className="heading-lg">
              Purpose-built for{" "}
              <span className="text-brand-steel">
                Zimbabwe&apos;s butcheries
              </span>
            </h2>
          </div>
          <Link href="/products" className="btn-secondary shrink-0">
            All Products <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map((product, i) => (
            <motion.div
              key={product.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="card-base card-hover overflow-hidden flex flex-col"
            >
              {/* Product Image */}
              <div className="relative h-52 bg-linear-to-br from-brand-surface to-brand-card flex items-center justify-center border-b border-brand-border group overflow-hidden">
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 text-[10px] font-bold tracking-widest uppercase bg-brand-steel text-white px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}

                {product.image ? (
                  <>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </>
                ) : (
                  <>
                    <span className="text-6xl opacity-30 transition-transform duration-500 group-hover:scale-110">
                      {productIcons[product.name] || "❄️"}
                    </span>
                    <div className="absolute inset-0 bg-linear-to-br from-brand-steel/5 to-transparent" />
                  </>
                )}

                <span className="absolute bottom-3 right-3 z-10 chip text-[10px]">
                  {product.categoryLabel}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 gap-3">
                <h3 className="font-display font-semibold text-lg text-brand-white leading-tight">
                  {product.name}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed flex-1">
                  {product.tagline}
                </p>

                <div className="flex gap-2 pt-2 border-t border-brand-border">
                  <a
                    href={buildWhatsApp(
                      `Hi Nexcool! I'd like to enquire about the ${product.name}.\n\nPlease send me more details and pricing.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp flex-1 justify-center py-2.5 text-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Enquiry
                  </a>
                  <Link
                    href="/products"
                    className="btn-secondary py-2.5 px-4 text-xs"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="section-pad py-24 border-t border-brand-border">
        <div className="mb-14">
          <div className="section-label">Testimonials</div>
          <h2 className="heading-lg max-w-xl">What our clients say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="card-base p-6 flex flex-col gap-4"
            >
              <StarRating rating={t.rating} />
              <blockquote className="text-sm text-brand-white/80 leading-relaxed flex-1">
                &quot;{t.quote}&quot;
              </blockquote>
              <div className="pt-4 border-t border-brand-border">
                <div className="font-semibold text-sm text-brand-white">
                  {t.author}
                </div>
                <div className="text-xs text-brand-muted mt-0.5">
                  {t.business} · {t.location}
                </div>
                <div className="chip mt-2 text-[10px]">{t.product}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────────────── */}
      <section className="section-pad py-20 border-t border-brand-border">
        <div className="relative rounded-3xl bg-brand-steel overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-20" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[80px]" />
          <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/60 mb-3">
                Get Started Today
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight max-w-lg">
                Ready to upgrade your cold storage?
              </h2>
              <p className="text-white/75 text-sm mt-3 max-w-md leading-relaxed">
                Talk to our team — we&apos;ll help you find the right equipment
                for your business size and budget.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-brand-steel-dark font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-brand-ice transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href={`tel:${COMPANY.phone}`}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-white/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
