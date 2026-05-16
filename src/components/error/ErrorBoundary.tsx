"use client";

import type { ReactNode } from "react";
import { Component } from "react";
import { Container } from "@/components/layout/Container";

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback?: (error: Error, reset: () => void) => ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

/**
 * Error Boundary component to catch and handle errors gracefully
 * Provides a fallback UI when errors occur in child components
 *
 * @example
 * <ErrorBoundary>
 *   <YourComponent />
 * </ErrorBoundary>
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error) {
    console.error("Error caught by ErrorBoundary:", error);
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.resetError);
      }

      return (
        <Container className="mt-12">
          <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-red-900">Something went wrong</h1>

            <p className="mt-3 text-sm text-red-700">
              An unexpected error occurred. Please try again or refresh the page.
            </p>

            <details className="mt-4 text-left text-sm text-red-600">
              <summary className="cursor-pointer font-medium hover:text-red-700">
                Error details (for developers)
              </summary>
              <pre className="mt-2 overflow-auto rounded-lg bg-red-900/10 p-3 text-xs">
                {this.state.error.message}
              </pre>
            </details>

            <button
              onClick={this.resetError}
              className="mt-6 inline-flex rounded-xl bg-red-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        </Container>
      );
    }

    return this.props.children;
  }
}
