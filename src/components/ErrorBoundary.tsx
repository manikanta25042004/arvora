import React from 'react';
import { Link } from 'react-router-dom';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  public state: State = { hasError: false, message: '' };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error) {
    console.error('ARVORA ErrorBoundary caught:', error);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF6EC] text-[#261E38] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-white border border-[#E0D6BF] rounded-2xl p-8 space-y-5">
            <h1 className="text-2xl font-bold tracking-tight text-[#3B2366]">Something paused unexpectedly.</h1>
            <p className="text-sm leading-relaxed text-[#5E5570]">
              We ran into a temporary issue loading this view. Your saved data remains protected. Try reloading the page or returning home.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-full bg-[#3B2366] text-white text-sm font-medium hover:bg-[#2563B8] transition-colors whitespace-nowrap shrink-0"
              >
                Reload page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-5 py-2.5 rounded-full border border-[#E0D6BF] text-[#261E38] text-sm font-medium hover:bg-[#F1EBD9] transition-colors whitespace-nowrap shrink-0"
              >
                Return home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
