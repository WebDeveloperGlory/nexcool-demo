"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY, SERVICES } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const SERVICE_OPTIONS = [
  "Meat Display Freezer",
  "Commercial Deep Freezer",
  "Walk-In Cold Room",
  "Bandsaw Machine",
  "AC Installation",
  "AC Repair",
  "Refrigeration Repair / Maintenance",
  "General Enquiry",
];

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: COMPANY.phoneDisplay,
    href: `tel:${COMPANY.phone}`,
    hint: "Available Mon–Sat, 24/7 for emergencies",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: COMPANY.phoneDisplay,
    href: `${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool! I'd like to get in touch.")}`,
    hint: "Fastest response — usually within minutes",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    hint: "We reply within one business day",
  },
  {
    icon: MapPin,
    label: "Address",
    value: COMPANY.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(COMPANY.address)}`,
    hint: "Harare, Zimbabwe",
    external: true,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat · Open 24 Hours",
    href: null,
    hint: "Emergency callouts available any time",
  },
];

interface FormState {
  name: string;
  phone: string;
  location: string;
  service: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  location: "",
  service: "",
  message: "",
};

function buildWhatsAppMessage(form: FormState): string {
  const lines = [
    `Hi Nexcool! I'd like to get in touch.`,
    ``,
    `👤 Name: ${form.name}`,
    `📞 Phone: ${form.phone}`,
    form.location ? `📍 Location: ${form.location}` : null,
    form.service ? `🔧 Enquiry: ${form.service}` : null,
    form.message ? `💬 Message: ${form.message}` : null,
  ].filter((l) => l !== null);
  return lines.join("\n");
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const set =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  function validate(): boolean {
    const errs: Partial<FormState> = {};
    if (!form.name.trim()) errs.name = "Your name is required.";
    if (!form.phone.trim()) errs.phone = "A contact number is required.";
    if (!form.service) errs.service = "Please select an enquiry type.";
    if (!form.message.trim()) errs.message = "Please include a brief message.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const text = buildWhatsAppMessage(form);
    const url = `${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleReset() {
    setForm(EMPTY);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <div className="bg-brand-charcoal min-h-screen">
      {/* ── PAGE HERO ────────────────────────────────────────────── */}
      <div className="relative pt-28 pb-20 section-pad overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-steel/30 to-transparent" />
        <div className="relative max-w-2xl">
          <div className="section-label">Get In Touch</div>
          <h1 className="heading-xl mb-5">
            Let&apos;s talk about your{" "}
            <span className="text-brand-steel">cold storage needs</span>
          </h1>
          <p className="body-text text-base md:text-lg max-w-lg">
            Fill in the form and we&apos;ll open a WhatsApp conversation with
            your details pre-filled — fastest way to get a quote or book a
            service.
          </p>
        </div>
      </div>

      <div className="section-pad py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 xl:gap-20 items-start">
          {/* ── FORM ─────────────────────────────────────────────── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            {submitted ? (
              /* ── SUCCESS STATE ──────────────────────────────────── */
              <div className="card-base p-10 md:p-14 flex flex-col items-center text-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-success/10 border border-brand-success/20 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-brand-success" />
                </div>
                <div>
                  <h2 className="heading-md mb-3">WhatsApp opened!</h2>
                  <p className="body-text max-w-sm mx-auto">
                    Your message has been pre-filled in WhatsApp. Just hit send
                    and we&apos;ll get back to you shortly.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                  <button
                    onClick={handleReset}
                    className="btn-secondary flex-1 justify-center py-3"
                  >
                    Send Another
                  </button>
                  <a
                    href={`${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool!")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp flex-1 justify-center py-3"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              /* ── FORM FIELDS ────────────────────────────────────── */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="card-base p-8 md:p-10 flex flex-col gap-5"
              >
                <div>
                  <h2 className="font-display font-semibold text-xl text-brand-white mb-1">
                    Send us a message
                  </h2>
                  <p className="text-xs text-brand-muted">
                    Submitting opens WhatsApp with your details pre-filled.
                  </p>
                </div>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Full Name <span className="text-brand-steel">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Tendai Moyo"
                      value={form.name}
                      onChange={set("name")}
                      className={`input-base ${errors.name ? "border-red-500/60 focus:border-red-500" : ""}`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Phone / WhatsApp{" "}
                      <span className="text-brand-steel">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+263 7XX XXX XXX"
                      value={form.phone}
                      onChange={set("phone")}
                      className={`input-base ${errors.phone ? "border-red-500/60 focus:border-red-500" : ""}`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    Your Location
                    <span className="text-brand-muted/50 font-normal normal-case tracking-normal ml-1">
                      (optional)
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bulawayo, Mutare, Harare…"
                    value={form.location}
                    onChange={set("location")}
                    className="input-base"
                  />
                </div>

                {/* Enquiry type */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    Enquiry Type <span className="text-brand-steel">*</span>
                  </label>
                  <select
                    value={form.service}
                    onChange={set("service")}
                    className={`input-base appearance-none bg-brand-surface cursor-pointer ${errors.service ? "border-red-500/60 focus:border-red-500" : ""}`}
                  >
                    <option value="" disabled>
                      Select what you need…
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-xs text-red-400">{errors.service}</p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    Message <span className="text-brand-steel">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your setup, size requirements, urgency, or anything else that helps us quote you faster…"
                    value={form.message}
                    onChange={set("message")}
                    className={`input-base resize-none ${errors.message ? "border-red-500/60 focus:border-red-500" : ""}`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-whatsapp w-full justify-center py-4 mt-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                  <Send className="w-3.5 h-3.5 ml-auto opacity-70" />
                </button>

                <p className="text-[11px] text-brand-muted/60 text-center leading-relaxed">
                  Tapping the button opens WhatsApp with your message
                  pre-filled. Your details are not stored anywhere.
                </p>
              </form>
            )}
          </motion.div>

          {/* ── CONTACT INFO SIDEBAR ─────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Contact items */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="card-base p-6 flex flex-col gap-1"
            >
              <h3 className="font-display font-semibold text-[15px] text-brand-white mb-4">
                Contact Details
              </h3>
              {CONTACT_ITEMS.map(
                ({ icon: Icon, label, value, href, hint, external }) => (
                  <div
                    key={label}
                    className="flex items-start gap-4 py-3 border-b border-brand-border last:border-0"
                  >
                    <div className="w-9 h-9 rounded-xl bg-brand-steel/10 border border-brand-steel/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-brand-steel" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-muted mb-0.5">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="text-sm font-medium text-brand-white hover:text-brand-steel transition-colors duration-200 flex items-center gap-1 group break-all"
                        >
                          {value}
                          {external && (
                            <ArrowUpRight className="w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          )}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-brand-white">
                          {value}
                        </span>
                      )}
                      {hint && (
                        <p className="text-xs text-brand-muted/70 mt-0.5">
                          {hint}
                        </p>
                      )}
                    </div>
                  </div>
                ),
              )}
            </motion.div>

            {/* Emergency callout card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="rounded-2xl bg-brand-steel/10 border border-brand-steel/20 p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse-slow" />
                <span className="text-xs font-bold text-brand-success uppercase tracking-wider">
                  24/7 Emergency Service
                </span>
              </div>
              <p className="text-sm text-brand-muted leading-relaxed">
                Refrigeration failure? Don&apos;t lose your stock. Call or
                WhatsApp us right now — we deploy technicians any time, day or
                night.
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="btn-primary justify-center py-3 text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call {COMPANY.phoneDisplay}
                </a>
                <a
                  href={`${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool! I have a refrigeration emergency and need urgent assistance.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp justify-center py-3 text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Emergency WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Services quick-links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="card-base p-6"
            >
              <h3 className="font-display font-semibold text-[13px] text-brand-muted uppercase tracking-wider mb-4">
                Our Services
              </h3>
              <div className="flex flex-col gap-2">
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href={`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hi Nexcool! I'd like to enquire about: ${s.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-brand-surface border border-transparent hover:border-brand-border transition-all duration-200 group"
                  >
                    <span className="text-sm text-brand-muted group-hover:text-brand-white transition-colors duration-200">
                      {s.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-brand-steel opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
