import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Search, Home, Grid3X3 } from 'lucide-react'

const tabs = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Brands', icon: Grid3X3, href: '/brands' },
  { label: 'Search', icon: Search, href: '/catalog' },
  { label: 'Wishlist', icon: Heart, href: '/account/wishlist' },
  { label: 'Account', icon: ShoppingBag, href: '/account/orders' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass border-t border-dark-border">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            to={tab.href}
            className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-gold transition-colors"
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] tracking-wider uppercase">{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
