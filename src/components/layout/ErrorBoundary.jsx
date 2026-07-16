import { Component } from 'react'
import { cn } from '@/utils/cn'
import Button from '@/components/ui/Button'
import { AlertTriangle } from 'lucide-react'

/**
 * ErrorBoundary — Catches JavaScript errors in the component tree
 * and renders a graceful fallback UI instead of a blank screen.
 *
 * Must be a class component (React error boundaries require getDerivedStateFromError).
 *
 * @prop {React.ReactNode} children
 * @prop {React.ReactNode} fallback — Custom fallback (optional)
 * @prop {Function} onError — Error reporting callback (optional)
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Report to external logging service if callback provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }

    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, errorInfo)
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Default fallback UI
      return (
        <div
          className={cn(
            'flex flex-col items-center justify-center',
            'min-h-[60vh] px-6 text-center'
          )}
          role="alert"
        >
          <div className="flex items-center justify-center w-16 h-16 mb-8 rounded-full bg-error/10">
            <AlertTriangle className="h-7 w-7 text-error" strokeWidth={1.5} />
          </div>

          <h2 className="text-h3 font-heading font-semibold text-heading mb-3">
            Something went wrong
          </h2>

          <p className="text-body text-body max-w-md mb-8">
            An unexpected error occurred. Please try again or contact support if the problem persists.
          </p>

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={this.handleReset}
            >
              Try Again
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={() => window.location.href = '/'}
            >
              Go Home
            </Button>
          </div>

          {import.meta.env.DEV && this.state.error && (
            <details className="mt-8 max-w-lg text-left">
              <summary className="text-body-sm text-[var(--muted)] cursor-pointer">
                Error details (dev only)
              </summary>
              <pre className="mt-2 p-4 bg-[var(--surface-secondary)] rounded-[var(--radius-md)] text-body-sm text-error overflow-auto max-h-48">
                {this.state.error.toString()}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}
