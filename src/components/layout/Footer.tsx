import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  brands: [
    { label: 'King & Country', href: '/brands/king-and-country' },
    { label: 'Thomas Gunn', href: '/brands/thomas-gunn' },
    { label: 'John Jenkins', href: '/brands/john-jenkins' },
    { label: 'W. Britain', href: '/brands/w-britain' },
    { label: 'First Legion', href: '/brands/first-legion' },
    { label: 'All Brands', href: '/brands' },
  ],
  collections: [
    { label: 'New Acquisitions', href: '/collections/new-arrivals' },
    { label: 'Limited Editions', href: '/collections/limited-editions' },
    { label: 'All Eras', href: '/eras/wwii' },
    { label: 'All Scales', href: '/scales/1-30' },
  ],
  about: [
    { label: 'Our Story', href: '/about/our-story' },
    { label: 'Craftsmanship', href: '/about/craftsmanship' },
    { label: 'Partnerships', href: '/about/partnerships' },
    { label: 'Sustainability', href: '/about/sustainability' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  collectors: [
    { label: "Collector's Guide", href: '/collectors/guide' },
    { label: 'Diorama Inspiration', href: '/collectors/diorama-inspiration' },
    { label: 'Community', href: '/collectors/community' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border pt-16 pb-24 lg:pb-16">
      <div className="container-premium">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
                <span className="text-gold text-xs font-bold">HC</span>
              </div>
              <span className="text-sm font-display font-medium tracking-wide">
                Heritage<span className="text-gold">·</span>Collectibles
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 max-w-xs">
              A curated digital archive of one of the world's most 
              comprehensive private collections of historical miniatures.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-xs">Seoul · London · Hong Kong</span>
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="nav-link text-foreground mb-4">Brands</h4>
            <ul className="space-y-2.5">
              {footerLinks.brands.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="nav-link text-foreground mb-4">Collections</h4>
            <ul className="space-y-2.5">
              {footerLinks.collections.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="nav-link text-foreground mt-6 mb-4">Collectors</h4>
            <ul className="space-y-2.5">
              {footerLinks.collectors.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="nav-link text-foreground mb-4">About</h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="nav-link text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:info@heritagecollectibles.com" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-gold transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  info@heritagecollectibles.com
                </a>
              </li>
              <li>
                <a href="tel:+821012345678" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-gold transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                  +82 10-1234-5678
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-dark-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground tracking-wider">
            &copy; {new Date().getFullYear()} Heritage Collectibles. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about/sustainability" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">
              Sustainability
            </Link>
            <Link to="/contact" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">
              Privacy Policy
            </Link>
            <Link to="/contact" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
