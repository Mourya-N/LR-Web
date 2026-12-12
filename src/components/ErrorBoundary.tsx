import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            background: '#06070b',
            color: '#f5f6fa',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: 460 }}>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
              LAVRAY Browser
            </h1>
            <p style={{ color: '#a8aec4', marginBottom: '1.25rem' }}>
              Something unexpected interrupted rendering. Reload the page to continue.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
