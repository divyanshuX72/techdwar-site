/**
 * TechDwar Technologies — Content Helper Utilities
 *
 * Pure functions for querying, filtering, sorting, and paginating
 * content collections. Works with any array of structured objects.
 */

/**
 * Find a single item by slug.
 *
 * @param {Array} collection
 * @param {string} slug
 * @returns {Object|null}
 */
export function findBySlug(collection, slug) {
  return collection.find((item) => item.slug === slug) || null
}

/**
 * Find a single item by ID.
 *
 * @param {Array} collection
 * @param {string} id
 * @returns {Object|null}
 */
export function findById(collection, id) {
  return collection.find((item) => item.id === id) || null
}

/**
 * Filter collection by a category field.
 *
 * @param {Array} collection
 * @param {string} category
 * @param {string} field — The field name to filter on (default: 'category')
 * @returns {Array}
 */
export function filterByCategory(collection, category, field = 'category') {
  if (!category || category === 'All') return collection
  return collection.filter((item) => item[field] === category)
}

/**
 * Search across specified fields in a collection.
 *
 * @param {Array} collection
 * @param {string} query — Search term
 * @param {Array<string>} fields — Fields to search in
 * @returns {Array}
 */
export function searchContent(collection, query, fields = ['title', 'name', 'description']) {
  if (!query || query.trim() === '') return collection
  const normalised = query.toLowerCase().trim()

  return collection.filter((item) =>
    fields.some((field) => {
      const value = item[field]
      if (typeof value === 'string') {
        return value.toLowerCase().includes(normalised)
      }
      if (Array.isArray(value)) {
        return value.some(
          (v) => typeof v === 'string' && v.toLowerCase().includes(normalised)
        )
      }
      return false
    })
  )
}

/**
 * Sort a collection by a field.
 *
 * @param {Array} collection
 * @param {string} field
 * @param {'asc'|'desc'} direction
 * @returns {Array}
 */
export function sortBy(collection, field, direction = 'asc') {
  return [...collection].sort((a, b) => {
    const valA = a[field]
    const valB = b[field]

    if (typeof valA === 'string' && typeof valB === 'string') {
      return direction === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA)
    }

    if (typeof valA === 'number' && typeof valB === 'number') {
      return direction === 'asc' ? valA - valB : valB - valA
    }

    return 0
  })
}

/**
 * Group a collection by a field value.
 *
 * @param {Array} collection
 * @param {string} field
 * @returns {Object} — { [fieldValue]: Array }
 */
export function groupBy(collection, field) {
  return collection.reduce((acc, item) => {
    const key = item[field] || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})
}

/**
 * Get featured items from a collection.
 *
 * @param {Array} collection
 * @param {number} limit
 * @returns {Array}
 */
export function getFeatured(collection, limit = 3) {
  return collection.filter((item) => item.featured).slice(0, limit)
}

/**
 * Get the latest items, sorted by date (descending).
 *
 * @param {Array} collection
 * @param {number} limit
 * @param {string} dateField
 * @returns {Array}
 */
export function getLatest(collection, limit = 3, dateField = 'date') {
  return [...collection]
    .sort((a, b) => new Date(b[dateField]) - new Date(a[dateField]))
    .slice(0, limit)
}

/**
 * Paginate a collection.
 *
 * @param {Array} collection
 * @param {number} page — 1-indexed
 * @param {number} perPage
 * @returns {{ items: Array, page: number, perPage: number, totalPages: number, totalItems: number, hasNext: boolean, hasPrev: boolean }}
 */
export function paginate(collection, page = 1, perPage = 10) {
  const totalItems = collection.length
  const totalPages = Math.ceil(totalItems / perPage)
  const currentPage = Math.max(1, Math.min(page, totalPages))
  const start = (currentPage - 1) * perPage
  const items = collection.slice(start, start + perPage)

  return {
    items,
    page: currentPage,
    perPage,
    totalPages,
    totalItems,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  }
}

/**
 * Get related items based on a shared field value.
 *
 * @param {Array} collection
 * @param {string} currentId — ID of the current item to exclude
 * @param {string} field — Field to match on (e.g., 'category', 'industry')
 * @param {number} limit
 * @returns {Array}
 */
export function getRelated(collection, currentId, field, limit = 3) {
  const current = collection.find((item) => item.id === currentId)
  if (!current) return collection.slice(0, limit)

  const value = current[field]
  return collection
    .filter((item) => item.id !== currentId && item[field] === value)
    .slice(0, limit)
}

/**
 * Get unique values for a given field across a collection.
 *
 * @param {Array} collection
 * @param {string} field
 * @returns {Array<string>}
 */
export function getUniqueValues(collection, field) {
  return [...new Set(collection.map((item) => item[field]).filter(Boolean))]
}
