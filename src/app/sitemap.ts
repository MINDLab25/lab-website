import type { MetadataRoute } from 'next'
import { lab } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  // '/resources/' is left out (and marked noindex in its layout) until it has real content
  return ['/', '/team/', '/publications/', '/news/'].map((path) => ({
    url: `${lab.url}${path}`,
    lastModified: new Date(), // build time = deploy time
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }))
}
