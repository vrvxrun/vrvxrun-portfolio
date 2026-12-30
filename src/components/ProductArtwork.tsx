import React from 'react';
import chapterlyImg from '../assets/chapterly-visual.jpg';
import finbuzImg from '../assets/finbuz-visual.jpg';
import pipoImg from '../assets/pipo-visual.jpg';
import larkImg from '../assets/lark-fashion.jpg';
import agentsImg from '../assets/agents-visual.jpg';
import type { PortfolioWorkItem } from '../types/portfolio';

interface ProductArtworkProps {
  item: PortfolioWorkItem;
  variant?: 'hero' | 'card' | 'modal';
  className?: string;
}

const IMAGE_MAP: Partial<Record<PortfolioWorkItem['imageKey'], string>> = {
  chapterly: chapterlyImg,
  finbuz: finbuzImg,
  pipo: pipoImg,
  lark: larkImg,
  agents: agentsImg,
};

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  item,
  variant = 'card',
  className = '',
}) => {
  const aspectClass =
    variant === 'hero'
      ? 'aspect-[16/10]'
      : variant === 'modal'
      ? 'aspect-[16/9]'
      : 'aspect-[4/3]';

  const photo = item.imagePath || IMAGE_MAP[item.imageKey];

  // Photo-backed art-directed compositions for Flagship Products or custom public/ images
  if (photo) {
    return (
      <div
        className={`relative overflow-hidden border hairline-border group ${aspectClass} ${className}`}
        style={{ backgroundColor: item.surfaceTint }}
      >
        <img
          src={photo}
          alt={`${item.title} — ${item.shortTitle} preview artwork`}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
        />

        {/* Subtle product-specific editorial overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              item.imageKey === 'lark'
                ? 'linear-gradient(to top, rgba(25,22,20,0.68) 0%, rgba(25,22,20,0.06) 55%, transparent 100%)'
                : 'linear-gradient(to top, rgba(13,20,18,0.64) 0%, rgba(13,20,18,0.05) 50%, transparent 100%)',
          }}
        />

        {/* Top index badge */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className="font-mono-meta text-[10px] px-2 py-0.5 border backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(255,255,255,0.88)',
              color: '#0D1F1A',
              borderColor: 'rgba(13,31,26,0.14)',
            }}
          >
            {item.kind === 'product' ? `Product ${item.code}` : `Project ${item.code}`}
          </span>
          <span
            className="font-mono-meta text-[10px] px-2 py-0.5 backdrop-blur-sm"
            style={{
              backgroundColor: item.accentHex,
              color: '#FFFFFF',
            }}
          >
            {item.status}
          </span>
        </div>

        {/* Distinct typographic signature per flagship product */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-4 text-white">
          <div className="min-w-0">
            {item.imageKey === 'lark' ? (
              <p className="font-luxury text-2xl sm:text-3xl tracking-[0.04em] leading-none">
                LARK
                <span className="text-xs font-sans font-normal tracking-[0.2em] ml-2 opacity-85">
                  CLOTHING .CO
                </span>
              </p>
            ) : item.imageKey === 'chapterly' ? (
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1" aria-hidden="true">
                  <span className="w-1.5 h-4 bg-white/60 block" />
                  <span className="w-1.5 h-6 bg-white/80 block" />
                  <span className="w-1.5 h-8 bg-white block" />
                </div>
                <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight leading-none">
                  {item.title}
                </p>
              </div>
            ) : (
              <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight leading-none">
                {item.title}
              </p>
            )}
            <p className="font-mono-meta text-[9px] mt-1.5 opacity-80 truncate">
              Editorial Artwork · {item.year}
            </p>
          </div>
          {variant !== 'card' && (
            <span className="hidden sm:inline-block font-mono-meta text-[9px] opacity-75 text-right max-w-[160px] leading-relaxed">
              Illustrative visual
            </span>
          )}
        </div>
      </div>
    );
  }

  // Bespoke architectural SVG / CSS schematic compositions for the 4 Substantive Projects
  return (
    <div
      className={`relative overflow-hidden border hairline-border flex flex-col justify-between p-5 ${aspectClass} ${className}`}
      style={{
        backgroundColor: 'var(--surface-2)',
        color: 'var(--text)',
      }}
    >
      {/* Top row */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <span
          className="font-mono-meta text-[10px] px-2 py-0.5 border"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          Project {item.code}
        </span>
        <span
          className="font-mono-meta text-[10px] px-2 py-0.5"
          style={{
            backgroundColor: item.accentHex,
            color: '#FFFFFF',
          }}
        >
          {item.status}
        </span>
      </div>

      {/* Center custom illustrative diagram */}
      <div className="my-4 flex-1 flex items-center justify-center relative z-10">
        {item.imageKey === 'expense' && (
          <div className="w-full space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-mono">
              <span className="px-2 py-1 border hairline-border flex-1 text-center" style={{ backgroundColor: 'var(--surface)' }}>
                BANK
              </span>
              <span style={{ color: item.accentHex }}>→</span>
              <span className="px-2 py-1 border hairline-border flex-1 text-center" style={{ backgroundColor: 'var(--surface)' }}>
                TALLY
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <span className="px-2 py-1 border hairline-border flex-1 text-center" style={{ backgroundColor: 'var(--surface)' }}>
                CASH
              </span>
              <span style={{ color: item.accentHex }}>→</span>
              <span className="px-2 py-1 border hairline-border flex-1 text-center" style={{ backgroundColor: 'var(--surface)' }}>
                SHEETS
              </span>
              <span style={{ color: item.accentHex }}>→</span>
              <span className="px-2 py-1 border hairline-border flex-1 text-center" style={{ backgroundColor: 'var(--surface)' }}>
                TALLY
              </span>
            </div>
            <div
              className="grid grid-cols-3 border text-[9px] font-mono-meta text-center"
              style={{ borderColor: item.accentHex, backgroundColor: 'var(--surface)' }}
            >
              <span className="py-1.5 px-1 border-r hairline-border">Posted?</span>
              <span className="py-1.5 px-1 border-r hairline-border">Entry Date</span>
              <span className="py-1.5 px-1">Voucher No.</span>
            </div>
          </div>
        )}

        {item.imageKey === 'command' && (
          <div className="w-full grid grid-cols-3 gap-2">
            {['Routines', 'BCA Sem 1', 'Skills', 'Roadmap', '2027 Goals', 'Cadence'].map(
              (label, idx) => (
                <div
                  key={label}
                  className="p-2 border hairline-border"
                  style={{ backgroundColor: 'var(--surface)' }}
                >
                  <div
                    className="h-1 w-full mb-1.5"
                    style={{
                      backgroundColor: idx % 2 === 0 ? item.accentHex : item.secondaryHex,
                      opacity: 0.3 + idx * 0.1,
                    }}
                  />
                  <span className="font-mono text-[9px] block truncate">{label}</span>
                </div>
              )
            )}
          </div>
        )}

        {item.imageKey === 'email' && (
          <div
            className="w-full border hairline-border p-3 space-y-2"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center justify-between border-b hairline-border pb-1.5">
              <span className="font-mono text-[9px]" style={{ color: 'var(--muted)' }}>
                HTML STUDIO · LIVE
              </span>
              <span className="font-mono text-[9px]" style={{ color: item.accentHex }}>
                DNS READY
              </span>
            </div>
            <div className="h-2.5 w-3/4" style={{ backgroundColor: item.accentHex, opacity: 0.25 }} />
            <div className="h-2 w-full" style={{ backgroundColor: 'var(--surface-2)' }} />
            <div className="h-2 w-5/6" style={{ backgroundColor: 'var(--surface-2)' }} />
            <div className="pt-1 flex items-center gap-2">
              <span className="w-5 h-5" style={{ backgroundColor: item.secondaryHex, opacity: 0.8 }} />
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-24" style={{ backgroundColor: 'var(--text)', opacity: 0.25 }} />
                <div className="h-1.5 w-32" style={{ backgroundColor: 'var(--text)', opacity: 0.15 }} />
              </div>
            </div>
          </div>
        )}

        {item.imageKey === 'sales' && (
          <div
            className="w-full border hairline-border p-3 space-y-2"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center justify-between text-[9px] font-mono-meta" style={{ color: 'var(--muted)' }}>
              <span>Ageing Schematic</span>
              <span style={{ color: item.accentHex }}>Multi-Branch</span>
            </div>
            <div className="flex items-end gap-2 h-14 pt-2">
              {[72, 48, 86, 36, 62].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 transition-all"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 2 ? item.accentHex : item.secondaryHex,
                    opacity: 0.22 + i * 0.14,
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between font-mono text-[8px]" style={{ color: 'var(--muted)' }}>
              <span>0–30d</span>
              <span>31–60d</span>
              <span>61–90d</span>
              <span>90+d</span>
              <span>Credit</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom meta */}
      <div className="flex items-end justify-between gap-2 relative z-10 pt-2 border-t hairline-border">
        <p className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
          Illustrative Schematic · {item.year}
        </p>
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: item.accentHex }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
