import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/utils/cn'
import Button from '@/components/ui/Button'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

/**
 * ContactForm — Enterprise contact form with validation.
 *
 * @prop {Function} onSubmit — Form submission handler
 */
export default function ContactForm({
  onSubmitForm,
  className,
  ...props
}) {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data) => {
    if (onSubmitForm) {
      await onSubmitForm(data)
    } else {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
    }
    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <div className={cn('text-center py-16', className)}>
        <p className="text-h4 font-heading font-semibold text-heading mb-3">
          Thank you
        </p>
        <p className="text-body text-body">
          We&apos;ll be in touch within 24 hours.
        </p>
      </div>
    )
  }

  const fieldClasses = cn(
    'w-full px-4 py-3 text-[0.9375rem]',
    'bg-[var(--surface)] text-heading',
    'border border-border rounded-[var(--radius-md)]',
    'placeholder:text-[var(--muted)]',
    'focus:outline-none focus:border-accent',
    'transition-colors duration-200'
  )

  const errorClasses = 'text-[0.75rem] text-error mt-1'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('flex flex-col gap-5', className)}
      {...props}
    >
      {/* Name & Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="text-body-sm font-medium text-heading mb-1.5 block">
            Full Name *
          </label>
          <input
            {...register('name')}
            id="contact-name"
            type="text"
            placeholder="John Smith"
            className={cn(fieldClasses, errors.name && 'border-error')}
          />
          {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="text-body-sm font-medium text-heading mb-1.5 block">
            Email Address *
          </label>
          <input
            {...register('email')}
            id="contact-email"
            type="email"
            placeholder="john@company.com"
            className={cn(fieldClasses, errors.email && 'border-error')}
          />
          {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
        </div>
      </div>

      {/* Company & Phone row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-company" className="text-body-sm font-medium text-heading mb-1.5 block">
            Company
          </label>
          <input
            {...register('company')}
            id="contact-company"
            type="text"
            placeholder="Company name"
            className={fieldClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="text-body-sm font-medium text-heading mb-1.5 block">
            Phone
          </label>
          <input
            {...register('phone')}
            id="contact-phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            className={fieldClasses}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="text-body-sm font-medium text-heading mb-1.5 block">
          Message *
        </label>
        <textarea
          {...register('message')}
          id="contact-message"
          rows={5}
          placeholder="Tell us about your project..."
          className={cn(
            fieldClasses,
            'resize-none',
            errors.message && 'border-error'
          )}
        />
        {errors.message && <p className={errorClasses}>{errors.message.message}</p>}
      </div>

      {/* Submit */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSubmitting}
          arrow={!isSubmitting}
        >
          Send Message
        </Button>
      </div>
    </form>
  )
}
