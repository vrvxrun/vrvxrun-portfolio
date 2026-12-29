import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-screen flex items-center justify-center p-6"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
        >
          <div className="surface-card max-w-lg w-full p-8">
            <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
              Runtime Recovery
            </p>
            <h1 className="text-2xl font-semibold mb-3">Something interrupted this view.</h1>
            <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-4 py-2 text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--text)',
                color: 'var(--bg)',
              }}
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
