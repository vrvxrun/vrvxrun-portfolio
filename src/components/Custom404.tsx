import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const Custom404: React.FC = () => {
  useDocumentTitle('404 — Page Not Found | Varun Verma', undefined, { noIndex: true });

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
      <div className="border-t border-b hairline-border py-16 sm:py-24 grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <p className="font-mono-meta text-xs mb-4" style={{ color: 'var(--accent)' }}>
            Error 404 / Route Index Missing
          </p>
          <h1 className="text-7xl sm:text-9xl font-semibold leading-[0.88] tracking-tighter mb-6">
            404<span style={{ color: 'var(--accent)' }}>.</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-xl" style={{ color: 'var(--muted)' }}>
            This coordinate does not map to a page in Varun Verma’s portfolio archive. Return to the studio index or explore products and projects directly.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border transition-colors"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          >
            <Compass className="w-4 h-4" />
            Explore Archive
          </Link>
        </div>
      </div>
    </section>
  );
};
