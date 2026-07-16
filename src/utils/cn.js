import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes with clsx support.
 * Resolves conflicts (e.g., `p-4` vs `p-6`) and supports
 * conditional class expressions.
 */
export const cn = (...inputs) => twMerge(clsx(inputs))
