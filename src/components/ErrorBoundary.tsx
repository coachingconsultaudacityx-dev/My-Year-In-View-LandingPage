import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8FC] text-[#1C1726] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#E4D7F0] p-8 text-center shadow-sm">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-2">
              {PRODUCT_IDENTITY.brand}
            </p>
            <h1 className="font-editorial text-2xl font-bold text-[#1C1726] mb-3">
              {PRODUCT_IDENTITY.name}
            </h1>
            <p className="text-sm text-[#534A63] leading-relaxed mb-6">
              Something went wrong while loading this page. Please refresh your browser, or go
              directly to checkout below.
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="w-full py-3 px-5 rounded-xl text-sm font-semibold text-[#4A0E78] bg-[#F4EEF9] hover:bg-[#E4D7F0] transition-colors"
              >
                Refresh Page
              </button>
              <a
                href={SELAR_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-xl text-sm font-bold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] transition-colors"
              >
                Go to Selar Checkout – {PRODUCT_IDENTITY.priceDisplay}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
