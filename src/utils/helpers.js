/**
 * Miscellaneous utility functions.
 */

/**
 * Format a number with commas (e.g., 1000 → "1,000").
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num)
}

/**
 * Clamp a value between min and max.
 */
export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max)
}

/**
 * Linear interpolation between two values.
 */
export const lerp = (start, end, factor) => {
  return start + (end - start) * factor
}

/**
 * Map a value from one range to another.
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}

/**
 * Debounce a function call.
 */
export const debounce = (fn, delay = 300) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Throttle a function call.
 */
export const throttle = (fn, limit = 100) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => { inThrottle = false }, limit)
    }
  }
}

/**
 * Generate a unique ID string.
 */
export const uid = (prefix = 'td') => {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`
}
