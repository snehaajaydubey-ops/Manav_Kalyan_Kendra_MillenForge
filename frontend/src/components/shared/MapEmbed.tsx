import { ExternalLink, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'

interface MapEmbedProps {
  heightClass?: string
}

export function MapEmbed({ heightClass = 'h-80' }: MapEmbedProps) {
  const embedUrl =
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
    `https://maps.google.com/maps?q=${encodeURIComponent(HOSPITAL_PROFILE.mapsQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOSPITAL_PROFILE.mapsQuery)}`

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className={`w-full bg-surface-100 ${heightClass}`}>
        <iframe
          title="Manav Kalyan Kendra Location Map — Dahisar East, S.V. Road, Mumbai"
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm text-slate-700">
          <MapPin className="h-4 w-4 shrink-0 text-medical-600" />
          <span>
            {HOSPITAL_PROFILE.addressLine}, {HOSPITAL_PROFILE.city},{' '}
            {HOSPITAL_PROFILE.state}
          </span>
        </div>
        <Button variant="outline" size="sm" asChild>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Get Directions
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </div>
  )
}
