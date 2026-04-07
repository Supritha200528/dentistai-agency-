import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
}

export class ErrorBoundary extends React.Component<React.ReactNode, ErrorBoundaryState> {
  constructor(props: React.ReactNode) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      // Log to console for debugging
      console.error('ErrorBoundary caught an error:', this.state.error, this.state.errorInfo);

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="max-w-2xl p-8 bg-white rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-red-600">Something went wrong</h2>
                <p className="text-sm text-gray-500">We're sorry, but something unexpected happened</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="font-mono text-sm text-red-800 mb-2">
                  {this.state.error?.message || 'An unexpected error occurred'}
                </p>
                {this.state.error?.name && (
                  <p className="text-xs text-red-600">Error type: {this.state.error.name}</p>
                )}
              </div>

              <details className="border border-gray-200 rounded-lg">
                <summary className="cursor-pointer px-4 py-2 bg-gray-50 hover:bg-gray-100 font-medium text-sm text-gray-700 rounded-t-lg">
                  Show Technical Details (for debugging)
                </summary>
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-auto max-h-96 whitespace-pre-wrap">
                    {this.state.error?.stack || 'No stack trace available'}
                  </pre>
                  {this.state.errorInfo && (
                    <>
                      <h4 className="font-semibold mt-4 mb-2 text-sm">Component Stack:</h4>
                      <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-auto max-h-96 whitespace-pre-wrap">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </>
                  )}
                </div>
              </details>

              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
                >
                  Reload Page
                </button>
                <button
                  onClick={() => {
                    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
                  }}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  Try Again
                </button>
                <a
                  href="/"
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors inline-block"
                >
                  Go to Homepage
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
