"use client";

import { useEffect, useRef } from "react";
import { X, MessageCircle, Mail, Phone, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type Product, COMPANY } from "@/lib/data";

interface EnquiryModalProps {
  product: Product | null;
  onClose: () => void;
}

function buildWhatsApp(product: Product) {
  const msg =
    `Hi Nexcool! I'd like to enquire about the *${product.name}*.\n\n` +
    `Category: ${product.categoryLabel}\n\n` +
    `Could you please send me:\n` +
    `- Current pricing\n` +
    `- Available specifications\n` +
    `- Lead time / delivery info\n\n` +
    `Thank you!`;
  return `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function buildEmail(product: Product) {
  const subject = encodeURIComponent(`Product Enquiry — ${product.name}`);
  const body = encodeURIComponent(
    `Hello Nexcool,\n\n` +
      `I would like to enquire about the ${product.name} (${product.categoryLabel}).\n\n` +
      `Please provide:\n` +
      `- Current pricing\n` +
      `- Available specifications\n` +
      `- Lead time and delivery information\n\n` +
      `Thank you.`,
  );
  return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const panelVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.2 } },
};

export default function EnquiryModal({ product, onClose }: EnquiryModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [product]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-9999 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={`Enquire about ${product.name}`}
            className="relative w-full sm:max-w-md bg-brand-card border border-brand-border rounded-t-3xl sm:rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.6)] overflow-hidden"
          >
            {/* Top drag handle (mobile) */}
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-brand-border" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-brand-border">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-steel mb-1">
                  {product.categoryLabel}
                </div>
                <h2 className="font-display font-semibold text-lg text-brand-white leading-snug">
                  {product.name}
                </h2>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-brand-muted hover:text-brand-white hover:bg-brand-surface transition-all duration-200"
                aria-label="Close enquiry modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 flex flex-col gap-4">
              <p className="text-sm text-brand-muted leading-relaxed">
                {product.tagline}
              </p>

              <p className="text-xs text-brand-muted/70 leading-relaxed">
                Choose how you&apos;d like to reach us — we respond to WhatsApp
                enquiries within minutes.
              </p>

              {/* Primary — WhatsApp */}
              <a
                href={buildWhatsApp(product)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="btn-whatsapp w-full justify-center py-4 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
                <ExternalLink className="w-3 h-3 opacity-60 ml-auto" />
              </a>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-brand-border" />
                <span className="text-[10px] text-brand-muted font-medium uppercase tracking-widest">
                  or
                </span>
                <div className="flex-1 h-px bg-brand-border" />
              </div>

              {/* Secondary options */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildEmail(product)}
                  onClick={onClose}
                  className="btn-secondary justify-center py-3 text-xs flex-col gap-1.5 h-auto"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email</span>
                </a>
                <a
                  href={`tel:${COMPANY.phone}`}
                  onClick={onClose}
                  className="btn-secondary justify-center py-3 text-xs flex-col gap-1.5 h-auto"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                </a>
              </div>

              {/* Contact info hint */}
              <div className="rounded-xl bg-brand-surface border border-brand-border p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-brand-muted">
                  <Phone className="w-3.5 h-3.5 text-brand-steel shrink-0" />
                  {COMPANY.phoneDisplay}
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-muted">
                  <Mail className="w-3.5 h-3.5 text-brand-steel shrink-0" />
                  {COMPANY.email}
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-muted/60 pt-1 border-t border-brand-border mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-success shrink-0" />
                  Available Mon–Sat · 24/7 for emergencies
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
