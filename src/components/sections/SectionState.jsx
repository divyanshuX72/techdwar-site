import { AlertTriangle } from 'lucide-react'
import { cn } from '@/utils/cn'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

/**
 * SectionState — Wraps section content to handle loading, error, and empty states.
 *
 * @prop {boolean} loading
 * @prop {Error|null} error
 * @prop {boolean} isEmpty
 * @prop {React.ReactNode} skeleton — Component to render while loading
 * @prop {Function} onRetry — Callback for error retry button
 * @prop {string} emptyTitle
 * @prop {string} emptyDescription
 */
export default function SectionState({
  loading,
  error,
  isEmpty,
  skeleton,
  onRetry,
  emptyTitle,
  emptyDescription,
  children,
}) {
  if (loading) {
    return skeleton || (
      <div className="w-full h-64 animate-pulse bg-[var(--surface-secondary)] rounded-[var(--radius-xl)]" />
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border border-error/20 rounded-[var(--radius-xl)] bg-error/5">
        <AlertTriangle className="w-10 h-10 text-error mb-4" />
        <h3 className="text-h5 font-heading font-semibold text-heading mb-2">
          Failed to load section
        </h3>
        <p className="text-body text-body mb-6">
          {error.message || 'An unexpected error occurred.'}
        </p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
      />
    )
  }

  return children
}
