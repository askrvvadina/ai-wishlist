export type Category = 'Tech' | 'Travel' | 'Clothes' | 'Education'

export interface WishlistItem {
    id: string
    title: string
    description: string
    category: Category
    completed: boolean
    createdAt: string
}
