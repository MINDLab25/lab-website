import { lab } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = {
  ...pageMetadata(
    '/resources/',
    `Datasets, code, and tools released by the ${lab.fullName} at ${lab.university}.`,
    'Resources',
  ),
  // The page still holds placeholder entries. Once `resources` in site.ts is real,
  // delete this line and add '/resources/' to the list in src/app/sitemap.ts.
  robots: { index: false, follow: true },
}

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children
}
