import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Heart, User, Menu, X, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Brands', href: '/brands' },
  { label: 'Collections', href: '/collections/new-arrivals' },
  { label: 'Eras', href: '/eras/wwii' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-premium">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
              <span className="text-gold text-xs font-bold">HC</span>
            </div>
            <span className="hidden sm:block text-sm font-display font-medium tracking-wide text-foreground group-hover:text-gold transition-colors">
              Heritage<span className="text-gold">·</span>Collectibles
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`nav-link transition-colors hover:text-gold ${
                  location.pathname.startsWith(link.href)
                    ? 'text-gold'
                    : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <button className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <Search className="w-4 h-4" />
              <span className="nav-link text-muted-foreground">Search</span>
            </button>
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Heart className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-gold text-[8px] font-bold flex items-center justify-center text-dark-bg">
                0
              </span>
            </button>
            <Link
              to="/account/wishlist"
              className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <User className="w-4 h-4" />
              <span className="nav-link text-muted-foreground">Account</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-foreground"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={`fixed inset-0 bg-dark-bg/95 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '64px' }}
      >
        <nav className="flex flex-col items-center justify-start gap-0 pt-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`w-full text-center py-5 nav-link border-b border-dark-border transition-colors ${
                location.pathname.startsWith(link.href)
                  ? 'text-gold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/account/wishlist"
            className="w-full text-center py-5 nav-link border-b border-dark-border text-muted-foreground hover:text-foreground transition-colors"
          >
            Account
          </Link>
        </nav>
      </div>
    </header>
  )
}
