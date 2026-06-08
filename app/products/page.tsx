"use client";

import { useState, useMemo } from "react";
import {
  MessageCircle,
  Mail,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PRODUCTS,
  COMPANY,
  type ProductCategory,
  type Product,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import EnquiryModal from "@/components/EnquiryModal";

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "display", label: "Meat Displays" },
  { value: "freezers", label: "Deep Freezers" },
  { value: "coldrooms", label: "Cold Rooms" },
  { value: "butchery", label: "Butchery Equipment" },
  { value: "ac", label: "Air Conditioning" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.07,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [search, setSearch] = useState("");
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === "all" || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.idealFor.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="bg-brand-charcoal min-h-screen">
      {/* ── PAGE HERO ────────────────────────────────────────────── */}
      <div className="relative pt-28 pb-16 section-pad border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-steel/8 rounded-full blur-[100px]" />

        <div className="relative">
          <div className="section-label">Our Equipment</div>
          <h1 className="heading-xl mb-4 max-w-2xl">
            Commercial Refrigeration &amp;{" "}
            <span className="text-brand-steel">Butchery Equipment</span>
          </h1>
          <p className="body-text max-w-xl mb-8">
            Every unit is manufactured for Zimbabwe&apos;s butcheries,
            supermarkets, and cold-storage operations. Enquire via WhatsApp or
            email — we respond fast.
          </p>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-11 pr-10"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-white transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="section-pad py-10">
        {/* ── CATEGORY TABS ────────────────────────────────────────── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10">
          <SlidersHorizontal className="w-4 h-4 text-brand-muted shrink-0 mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-brand-steel border-brand-steel text-white shadow-steel-glow"
                  : "bg-brand-card border-brand-border text-brand-muted hover:text-brand-white hover:border-brand-steel/40"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── RESULTS COUNT ────────────────────────────────────────── */}
        <p className="text-xs text-brand-muted mb-6">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          {search && (
            <span>
              {" "}
              for &quot;<span className="text-brand-white">{search}</span>&quot;
            </span>
          )}
        </p>

        {/* ── PRODUCT GRID ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-brand-muted text-sm">
                No products match your search.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className="mt-4 text-brand-steel text-sm hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={i}
                >
                  <ProductCard
                    product={product}
                    onEnquire={setEnquiryProduct}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── BOTTOM CTA ───────────────────────────────────────────── */}
        <div className="mt-20 rounded-3xl bg-brand-surface border border-brand-border p-10 md:p-14 text-center">
          <div className="section-label justify-center">
            Can&apos;t find what you need?
          </div>
          <h2 className="heading-md mb-3">We build custom equipment too</h2>
          <p className="body-text max-w-md mx-auto mb-8">
            If you don&apos;t see exactly what you&apos;re looking for, reach
            out — we manufacture to spec and can quote custom cold room sizes
            and butchery setups.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={`${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Nexcool! I have a custom equipment requirement I'd like to discuss.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Custom Order
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="btn-secondary px-7 py-3.5"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </div>
        </div>
      </div>

      {/* ── ENQUIRY MODAL ────────────────────────────────────────── */}
      <EnquiryModal
        product={enquiryProduct}
        onClose={() => setEnquiryProduct(null)}
      />
    </div>
  );
}
