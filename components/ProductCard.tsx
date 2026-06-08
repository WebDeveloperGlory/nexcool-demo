"use client";

import Image from "next/image";
import { MessageCircle, Mail, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type Product, COMPANY } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  /** Show expanded specs and full feature list by default */
  defaultExpanded?: boolean;
  /** Called when user clicks "Enquire" — pass to open a modal instead of direct link */
  onEnquire?: (product: Product) => void;
}

function buildWhatsApp(productName: string) {
  const msg =
    `Hi Nexcool! I'd like to enquire about the *${productName}*.\n\n` +
    `Could you please send me:\n- Current pricing\n- Available specs\n- Lead time / delivery info\n\nThank you!`;
  return `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function buildEmail(productName: string) {
  const subject = encodeURIComponent(`Product Enquiry — ${productName}`);
  const body = encodeURIComponent(
    `Hello Nexcool,\n\nI would like to enquire about the ${productName}.\n\nPlease provide:\n- Current pricing\n- Available specifications\n- Lead time and delivery information\n\nThank you.`,
  );
  return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
}

export default function ProductCard({
  product,
  defaultExpanded = false,
  onEnquire,
}: ProductCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const hasSpecs = product.specs && Object.keys(product.specs).length > 0;

  return (
    <article className="card-base card-hover overflow-hidden flex flex-col group">
      {/* ── IMAGE ──────────────────────────────────────────────── */}
      <div className="relative h-56 bg-linear-to-br from-brand-surface to-brand-card border-b border-brand-border overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          /* Placeholder until real images are added */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span className="text-5xl opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">
              🧊
            </span>
            <span className="text-[10px] text-brand-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Image coming soon
            </span>
          </div>
        )}

        {/* Overlays */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 text-[10px] font-bold tracking-widest uppercase bg-brand-steel text-white px-3 py-1 rounded-full shadow-steel-glow">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 z-10 chip text-[10px]">
          {product.categoryLabel}
        </span>
      </div>

      {/* ── BODY ───────────────────────────────────────────────── */}
      <div className="p-6 flex flex-col flex-1 gap-3">
        <h2 className="font-display font-semibold text-[17px] text-brand-white leading-snug">
          {product.name}
        </h2>
        <p className="text-sm text-brand-steel font-medium leading-snug">
          {product.tagline}
        </p>
        <p className="text-sm text-brand-muted leading-relaxed">
          {product.description}
        </p>

        {/* Features — always show first 3, rest behind toggle */}
        <ul className="flex flex-col gap-1.5 mt-1">
          {product.features.slice(0, 3).map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-xs text-brand-muted"
            >
              <span className="text-brand-steel mt-0.5 shrink-0 font-bold">
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="expanded"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-4 pt-2">
                {/* Remaining features */}
                {product.features.length > 3 && (
                  <ul className="flex flex-col gap-1.5">
                    {product.features.slice(3).map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-xs text-brand-muted"
                      >
                        <span className="text-brand-steel mt-0.5 shrink-0 font-bold">
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Specs table */}
                {hasSpecs && (
                  <div className="rounded-xl bg-brand-surface border border-brand-border p-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-muted mb-3">
                      Specifications
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(product.specs!).map(([key, val]) => (
                        <div key={key}>
                          <div className="text-[10px] uppercase tracking-wider text-brand-muted/70 font-semibold">
                            {key}
                          </div>
                          <div className="text-xs text-brand-white font-medium mt-0.5 leading-snug">
                            {val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ideal for */}
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-muted mb-2">
                    Ideal For
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.idealFor.map((tag) => (
                      <span key={tag} className="chip text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-steel transition-colors duration-200 w-fit mt-1"
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" /> Show less
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" /> Show specs &amp; more
            </>
          )}
        </button>
      </div>

      {/* ── FOOTER CTAs ────────────────────────────────────────── */}
      <div className="px-6 pb-6 pt-2 flex gap-2 border-t border-brand-border mt-auto">
        {onEnquire ? (
          <button
            onClick={() => onEnquire(product)}
            className="btn-whatsapp flex-1 justify-center py-2.5 text-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Enquire
          </button>
        ) : (
          <a
            href={buildWhatsApp(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 justify-center py-2.5 text-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Enquiry
          </a>
        )}
        <a
          href={buildEmail(product.name)}
          className="btn-secondary py-2.5 px-4 text-xs"
          title={`Email enquiry for ${product.name}`}
        >
          <Mail className="w-3.5 h-3.5" />
          Email
        </a>
      </div>
    </article>
  );
}
