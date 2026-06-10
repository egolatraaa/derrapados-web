export type RaceTheme = 'mcqueen' | 'rainbow' | 'nature'

export interface Race {
  title: string
  slug: string
  date: string
  place: string
  tag: string
  status: 'published' | 'draft' | 'sold-out' | 'soon'
  featured?: boolean
  copy: string
  priceFrom?: string
  capacity?: number
  heroImage?: string
  mobileHeroImage?: string
  cardImage?: string
  theme: RaceTheme
}
