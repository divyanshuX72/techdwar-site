/**
 * TechDwar Technologies — Social Data (Enhanced)
 *
 * Re-exports social links from constants and adds sharing config.
 */

export { SOCIAL_LINKS } from '@/constants/social'

/**
 * Social sharing configuration for blog posts and pages.
 */
export const sharingPlatforms = [
  {
    id: 'twitter',
    label: 'Share on Twitter',
    getUrl: (pageUrl, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(title)}`,
  },
  {
    id: 'linkedin',
    label: 'Share on LinkedIn',
    getUrl: (pageUrl) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
  },
  {
    id: 'facebook',
    label: 'Share on Facebook',
    getUrl: (pageUrl) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
  },
  {
    id: 'email',
    label: 'Share via Email',
    getUrl: (pageUrl, title) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(pageUrl)}`,
  },
]

/**
 * Get sharing URLs for a specific page.
 */
export function getShareUrls(pageUrl, title) {
  return sharingPlatforms.map((platform) => ({
    ...platform,
    url: platform.getUrl(pageUrl, title),
  }))
}
