import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'text-color': [
        'text-heading', 'text-body', 'text-primary', 'text-accent', 
        'text-success', 'text-warning', 'text-error', 'text-muted',
        'text-bg-primary', 'text-bg-secondary',
        { text: [(value) => value.startsWith('[var(')] }
      ],
    },
  },
})

export const cn = (...inputs) => customTwMerge(clsx(inputs))
