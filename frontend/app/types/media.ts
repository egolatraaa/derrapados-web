export interface GalleryPhoto {
  id?: number
  src: string
  alt: string
}

export interface PastRace {
  id?: number
  title: string
  slug: string
  location: string
  date: string
  bannerImage: string
  photos: GalleryPhoto[]
}
