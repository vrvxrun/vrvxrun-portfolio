import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { PortfolioWorkItem } from '../types/portfolio';
import { usePreferences } from '../hooks/usePreferences';
import { CategoryBadge } from './CategoryBadge';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: PortfolioWorkItem;
  index: number;
  featuredLayout?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  featuredLayout = true,
}) => {
  const { openCaseStudy } = usePreferences();
  const reverse = index % 2 === 1;

  // Distinct asymmetric editorial spreads so no two products feel identical
  if (featuredLayout) {
    return (
      <article
        className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 lg:py-16 border-b hairline-border"
        data-product-id={product.id}
      >
        <div
          className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <button
            type="button"
            onClick={() => openCaseStudy(product)}
            className="w-full text-left cursor-pointer block focus-visible:outline-2"
            aria-label={`Open case study for ${product.title}`}
          >
            <ProductArtwork item={product} variant="hero" />
          </button>
          <p className="font-mono text-[10px] mt-2" style={{ color: 'var(--muted)' }}>
            {product.mockupDisclaimer}
          </p>
        </div>

        <div
          className={`lg:col-span-5 flex flex-col justify-between ${
            reverse ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className="font-mono-meta text-xs px-2 py-0.5 border"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
              >
                Product {product.code}
              </span>
              <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                {product.year}
              </span>
            </div>

            <h3
              className={`${
                product.imageKey === 'lark' ? 'font-luxury tracking-[0.01em]' : 'font-display'
              } text-3xl sm:text-4xl font-semibold leading-[1.06] mb-4`}
            >
              {product.title}
            </h3>

            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              {product.description}
            </p>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.categories.map((cat) => (
                <CategoryBadge key={cat} category={cat} interactive size="xs" />
              ))}
            </div>

            {/* Key technical highlights strip */}
            <div
              className="grid grid-cols-2 gap-px border hairline-border mb-6"
              style={{ backgroundColor: 'var(--border)' }}
            >
              {product.highlights.slice(0, 4).map((hl) => (
                <div
                  key={hl.label}
                  className="p-3"
                  style={{ backgroundColor: 'var(--surface)' }}
                >
                  <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                    {hl.label}
                  </p>
                  <p className="font-display font-semibold text-xs sm:text-sm">{hl.value}</p>
                </div>
              ))}
            </div>

            {/* Selective feature bullets */}
            <ul className="space-y-1.5 mb-7 text-sm" style={{ color: 'var(--text)' }}>
              {product.features.slice(0, 4).map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: product.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
              {product.features.length > 4 && (
                <li className="text-xs font-mono pt-1" style={{ color: 'var(--muted)' }}>
                  + {product.features.length - 4} more highlights inside case study
                </li>
              )}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openCaseStudy(product)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              <BookOpen className="w-4 h-4" />
              Explore Case Study
            </button>
            {product.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border transition-colors hover:opacity-80"
                style={{ borderColor: product.accentHex, color: 'var(--accent-text)' }}
              >
                Live Product
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {product.githubUrl && (
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
              >
                GitHub
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card hover-lift flex flex-col justify-between">
      <div>
        <button
          type="button"
          onClick={() => openCaseStudy(product)}
          className="w-full text-left cursor-pointer block"
        >
          <ProductArtwork item={product} variant="card" />
        </button>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {product.categories.map((cat) => (
              <CategoryBadge key={cat} category={cat} size="xs" />
            ))}
          </div>
          <h3
            className={`${
              product.imageKey === 'lark' ? 'font-luxury' : 'font-display'
            } text-xl font-semibold mb-2`}
          >
            {product.title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {product.summary}
          </p>
        </div>
      </div>
      <div className="px-5 sm:px-6 pb-5 flex items-center justify-between gap-2 pt-3 border-t hairline-border">
        <button
          type="button"
          onClick={() => openCaseStudy(product)}
          className="text-xs font-mono-meta editorial-link cursor-pointer"
          style={{ color: 'var(--text)' }}
        >
          Case Study
        </button>
        {product.liveUrl && (
          <a
            href={product.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono-meta inline-flex items-center gap-1"
            style={{ color: product.accentHex }}
          >
            Live <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
};
