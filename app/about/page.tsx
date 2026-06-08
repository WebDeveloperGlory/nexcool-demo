"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS, STATS, COMPANY } from "@/lib/data";

const VALUES = [
  {
    icon: "🏭",
    title: "Local Manufacturing",
    body: "Every unit we sell is manufactured right here in Zimbabwe. This means faster delivery, easier spares sourcing, and equipment built for our local conditions.",
  },
  {
    icon: "⚡",
    title: "Rapid Response",
    body: "We understand that a broken freezer isn't just an inconvenience — it's stock loss. Our technicians are deployed fast, 24 hours a day.",
  },
  {
    icon: "🤝",
    title: "Honest Pricing",
    body: "Clear, upfront quotes with no hidden charges. We'd rather earn long-term clients than win one job with a misleading estimate.",
  },
  {
    icon: "🔩",
    title: "Quality First",
    body: "We use industrial-grade components throughout. Our equipment is built to run continuously in demanding commercial environments.",
  },
];

const MILESTONES = [
  {
    year: "Founded",
    note: "Nexcool Refrigeration established in Harare, Zimbabwe.",
  },
  {
    year: "Growth",
    note: "Expanded to full cold room fabrication and installation services.",
  },
  {
    year: "Today",
    note: "Serving butcheries, supermarkets, and businesses across Zimbabwe with 500+ units installed.",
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

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-brand-steel fill-brand-steel" : "text-brand-border"}`}
        />
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-brand-charcoal min-h-screen">
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <div className="relative pt-28 pb-20 section-pad overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="relative max-w-3xl">
          <div className="section-label">About Nexcool</div>
          <h1 className="heading-xl mb-5">
            Zimbabwe&apos;s trusted manufacturer of{" "}
            <span className="text-brand-steel">cold chain equipment</span>
          </h1>
          <p className="body-text text-base md:text-lg max-w-xl">
            Nexcool Refrigeration designs, manufactures, and services commercial
            butchery and refrigeration equipment for businesses across Zimbabwe
            — from small butcheries to large supermarkets.
          </p>
        </div>
      </div>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section className="section-pad py-16 border-b border-brand-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="text-center"
            >
              <div className="font-display font-bold text-4xl md:text-5xl text-brand-white mb-2">
                {s.value}
              </div>
              <div className="text-sm text-brand-muted">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── OUR STORY ─────────────────────────────────────────────── */}
      <section className="section-pad py-24 border-b border-brand-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="section-label">Our Story</div>
            <h2 className="heading-lg mb-6">
              Built from the ground up for Zimbabwe
            </h2>
            <div className="flex flex-col gap-4 text-sm text-brand-muted leading-relaxed">
              <p>
                Nexcool Refrigeration was founded with a simple premise:
                Zimbabwe&apos;s butcheries and food businesses deserve reliable,
                locally-manufactured cold equipment — without the import delays,
                currency headaches, and after-sales black holes that come with
                foreign suppliers.
              </p>
              <p>
                We design and build our equipment to handle the realities of
                Zimbabwe&apos;s operating environment — load shedding, heat, and
                high-throughput demand. Every unit leaves our facility tested
                and ready for commercial operation.
              </p>
              <p>
                Beyond equipment, we offer a full end-to-end service: cold room
                design and installation, ongoing maintenance contracts,
                emergency callouts, and AC installation and repair. One team,
                total accountability.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              {MILESTONES.map((m, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="shrink-0 w-20 text-xs font-bold text-brand-steel uppercase tracking-wider pt-0.5">
                    {m.year}
                  </div>
                  <div className="text-sm text-brand-muted leading-relaxed border-l border-brand-border pl-4">
                    {m.note}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="card-base p-6 card-hover"
              >
                <div className="text-2xl mb-4">{v.icon}</div>
                <h3 className="font-display font-semibold text-[15px] text-brand-white mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE SUPPLY ────────────────────────────────────────── */}
      <section className="section-pad py-20 border-b border-brand-border bg-brand-surface/30">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label">What We Supply</div>
          <h2 className="heading-lg">Everything your butchery needs</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { icon: "🧊", label: "Meat Display Freezers" },
            { icon: "❄️", label: "Commercial Deep Freezers" },
            { icon: "🏠", label: "Walk-In Cold Rooms" },
            { icon: "🔪", label: "Bandsaw Machines" },
            { icon: "💨", label: "AC Systems" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="card-base p-5 text-center card-hover"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="text-xs font-semibold text-brand-white leading-snug">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className="section-pad py-24 border-b border-brand-border">
        <div className="mb-12">
          <div className="section-label">Client Testimonials</div>
          <h2 className="heading-lg">Trusted by businesses across Zimbabwe</h2>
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
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="section-pad py-20 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="section-label justify-center">Work With Us</div>
          <h2 className="heading-lg mb-4">Ready to talk equipment?</h2>
          <p className="body-text max-w-md mx-auto mb-8">
            Whether you&apos;re setting up a new butchery or upgrading existing
            equipment, Nexcool is ready to help.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={`${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool! I'd like to discuss refrigeration equipment for my business.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link href="/products" className="btn-secondary px-7 py-3.5">
              View Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
