import { useEffect } from 'react'

interface PageMetaOptions {
  title: string
  description: string
}

const DEFAULT_TITLE = 'Manav Kalyan Kendra | Healthcare with Compassion'

/**
 * Updates document title and meta description per route for SEO and accessibility.
 */
export function usePageMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = title ? `${title} | Manav Kalyan Kendra` : DEFAULT_TITLE
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [title, description])
}
