import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Unhandled UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#f4f8fe] px-4 py-12">
          <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
            <h1 className="font-display text-2xl font-semibold text-[#032d60]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#444]">
              An unexpected error occurred while rendering this page. Reload to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0155cc]"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
