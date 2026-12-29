import React, { useEffect } from 'react';
import { Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';

export const AdminDrawer: React.FC = () => {
  const { adminOpen, setAdminOpen, overrides, updateOverrides, resetOverrides, showToast } =
    usePreferences();

  useEffect(() => {
    if (!adminOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAdminOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [adminOpen, setAdminOpen]);

  if (!adminOpen) return null;

  const handleExport = async () => {
    const payload = JSON.stringify(overrides, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      showToast('Copied studio overrides JSON to clipboard', 'success');
    } catch {
      showToast('Could not access clipboard automatically', 'warning');
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-[95] flex justify-end animate-overlay"
      style={{ backgroundColor: 'rgba(8, 12, 10, 0.45)', backdropFilter: 'blur(3px)' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setAdminOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Studio Editor"
    >
      <div
        className="w-full max-w-md h-full border-l overflow-y-auto flex flex-col justify-between p-6 animate-modal"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text)',
        }}
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b hairline-border mb-6">
            <div>
              <p
                className="font-mono-meta text-[10px] inline-flex items-center gap-1.5 mb-2"
                style={{ color: 'var(--accent)' }}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Local Studio Editor
              </p>
              <h2 className="text-xl font-semibold">Editable Placeholders</h2>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                Changes save only to this browser via localStorage so you can preview future roles, your monogram, or verified links before editing{' '}
                <code className="font-mono">src/data/portfolioData.ts</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAdminOpen(false)}
              aria-label="Close Studio Editor"
              className="w-8 h-8 flex items-center justify-center border cursor-pointer shrink-0"
              style={{ borderColor: 'var(--border)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-5">
            <fieldset className="space-y-3">
              <legend className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--muted)' }}>
                Identity &amp; Monogram
              </legend>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-monogram">
                  Monogram / Logo Text
                </label>
                <input
                  id="ed-monogram"
                  type="text"
                  maxLength={5}
                  value={overrides.monogram}
                  onChange={(e) => updateOverrides({ monogram: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-headline">
                  Hero Headline
                </label>
                <textarea
                  id="ed-headline"
                  rows={2}
                  value={overrides.headline}
                  onChange={(e) => updateOverrides({ headline: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent resize-none"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
            </fieldset>

            <fieldset className="space-y-3 pt-4 border-t hairline-border">
              <legend className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--muted)' }}>
                Contact &amp; Social Links
              </legend>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-email">
                  Email Address
                </label>
                <input
                  id="ed-email"
                  type="email"
                  placeholder="you@domain.com"
                  value={overrides.email}
                  onChange={(e) => updateOverrides({ email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-phone">
                  Phone (Optional)
                </label>
                <input
                  id="ed-phone"
                  type="text"
                  placeholder="Leave blank if private"
                  value={overrides.phone}
                  onChange={(e) => updateOverrides({ phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-linkedin">
                  LinkedIn URL
                </label>
                <input
                  id="ed-linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/…"
                  value={overrides.linkedinUrl}
                  onChange={(e) => updateOverrides({ linkedinUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-github">
                  GitHub URL
                </label>
                <input
                  id="ed-github"
                  type="url"
                  placeholder="https://github.com/…"
                  value={overrides.githubUrl}
                  onChange={(e) => updateOverrides({ githubUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-instagram">
                  Instagram URL
                </label>
                <input
                  id="ed-instagram"
                  type="url"
                  placeholder="https://instagram.com/…"
                  value={overrides.instagramUrl}
                  onChange={(e) => updateOverrides({ instagramUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
            </fieldset>

            <fieldset className="space-y-3 pt-4 border-t hairline-border">
              <legend className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--muted)' }}>
                Primary Experience (Editable)
              </legend>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-role">
                  Role Title
                </label>
                <input
                  id="ed-role"
                  type="text"
                  value={overrides.experienceRole}
                  onChange={(e) => updateOverrides({ experienceRole: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" htmlFor="ed-org">
                  Organisation
                </label>
                <input
                  id="ed-org"
                  type="text"
                  value={overrides.experienceOrg}
                  onChange={(e) => updateOverrides({ experienceOrg: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="ed-loc">
                    Location
                  </label>
                  <input
                    id="ed-loc"
                    type="text"
                    value={overrides.experienceLocation}
                    onChange={(e) => updateOverrides({ experienceLocation: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="ed-start">
                    Start Date
                  </label>
                  <input
                    id="ed-start"
                    type="text"
                    value={overrides.experienceStart}
                    onChange={(e) => updateOverrides({ experienceStart: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
              </div>
            </fieldset>
          </div>
        </div>

        <div className="pt-6 mt-6 border-t hairline-border flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-mono-meta cursor-pointer"
            style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
          >
            <Copy className="w-3.5 h-3.5" />
            Copy JSON
          </button>
          <button
            type="button"
            onClick={resetOverrides}
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-mono-meta border cursor-pointer"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
