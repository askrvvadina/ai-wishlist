import type { WishlistItem } from '../types'
import WishlistCard from './WishlistCard'

interface WishlistListProps {
    items: WishlistItem[]
    onToggleComplete: (id: string) => void
    onDelete: (id: string) => void
}

const WishlistList = ({ items, onToggleComplete, onDelete }: WishlistListProps) => {
    return (
        <div className="grid gap-6 xl:grid-cols-2">
            {items.map((item) => (
                <WishlistCard key={item.id} item={item} onToggleComplete={onToggleComplete} onDelete={onDelete} />
            ))}
        </div>
    )
}

export default WishlistList
