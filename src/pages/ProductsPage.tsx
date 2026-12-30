import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, FLAGSHIP_PRODUCTS } from '../data/portfolioData';
import type { PortfolioCategory } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

export const ProductsPage: React.FC = () => {
  useDocumentTitle(
    'Products — Varun Verma | Flagship Digital Products',
    'Explore five flagship digital products built by Varun Verma: Chapterly 2.0, Finbuz, PI & PO Generator Pro, LARK CLOTHING .CO, and Agents.Ai Hub.',
    { canonicalPath: '/products' }
  );

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory | 'All'>('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return FLAGSHIP_PRODUCTS;
    return FLAGSHIP_PRODUCTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16">
      <div className="mb-10">
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 02 / Flagship Studio Catalogue
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight mb-5 max-w-4xl">
          Five distinct products. Five art directions.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          From an offline-first AI course studio and Tally-inspired finance web app to luxury editorial commerce and document engineering kits.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-t border-b hairline-border mb-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter products by category">
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="px-3.5 py-2 font-mono-meta text-[11px] border cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--text)' : 'var(--surface)',
                  color: active ? 'var(--bg)' : 'var(--text)',
                  borderColor: active ? 'var(--text)' : 'var(--border)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono-meta text-[11px]" style={{ color: 'var(--muted)' }}>
          Showing {filtered.length} of {FLAGSHIP_PRODUCTS.length} products
        </span>
      </div>

      {/* Alternating Art-Directed Editorial Spreads */}
      <div>
        {filtered.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} featuredLayout />
        ))}
      </div>

      {/* Bridge to full 9-item Archive */}
      <section className="mt-20">
        <SectionHeading
          number="→"
          eyebrow="Complete Archive"
          title="Looking for operational & analytical projects too?"
          description="Explore all 9 products and substantive projects with combined category, skill, and certification filtering."
          rightSlot={
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              Open Project Archive
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
      </section>
    </div>
  );
};
