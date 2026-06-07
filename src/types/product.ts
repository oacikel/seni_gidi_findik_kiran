export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  imageUrl: string
  badgeLabel?: string
  tags: string[]
}
