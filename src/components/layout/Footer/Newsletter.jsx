import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Loader2, Check } from 'lucide-react'
import { cn } from '@/utils/cn'

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

/**
 * Newsletter — Email signup form with validation.
 * Compact inline layout for the footer.
 */
export default function Newsletter({ className, ...props }) {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data) => {
    // Simulate API call — replace with real endpoint
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    reset()

    // Reset success state after 4 seconds
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className={cn('max-w-sm', className)} {...props}>
      <h4 className="text-caption text-heading mb-3">
        Stay Updated
      </h4>
      <p className="text-body-sm text-[var(--muted)] mb-4">
        Industry insights and company updates. No spam.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
        <div className="flex-1 relative">
          <input
            {...register('email')}
            type="email"
            placeholder="your@email.com"
            disabled={isSubmitting}
            className={cn(
              'w-full px-4 py-2.5 text-[0.875rem]',
              'bg-[var(--surface-secondary)] text-heading',
              'border border-border rounded-[var(--radius-md)]',
              'placeholder:text-[var(--muted)]',
              'focus:outline-none focus:border-accent',
              'transition-colors duration-200',
              'disabled:opacity-50',
              errors.email && 'border-error focus:border-error'
            )}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || submitted}
          className={cn(
            'flex items-center justify-center',
            'w-10 h-10 shrink-0',
            'rounded-[var(--radius-md)]',
            'transition-colors duration-200',
            'cursor-pointer',
            submitted
              ? 'bg-success text-white'
              : 'bg-primary text-[var(--bg-primary)] hover:opacity-90',
            'disabled:opacity-70'
          )}
          aria-label="Subscribe"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : submitted ? (
            <Check className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
        </button>
      </form>

      {errors.email && (
        <p className="text-[0.75rem] text-error mt-1.5">
          {errors.email.message}
        </p>
      )}
    </div>
  )
}
