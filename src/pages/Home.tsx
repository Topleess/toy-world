import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Sparkles, Shield, Eye } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg to-dark-card" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />

        {/* Decorative lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

        <div className="container-premium relative z-10 text-center py-32">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-[10px] tracking-[0.2em] uppercase mb-6">
              <Sparkles className="w-3 h-3" />
              Heritage Collectibles — A Private Archive
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-6">
              A Lifetime Collection
              <br />
              <span className="text-gold-gradient">Assembled Piece by Piece</span>
            </h1>

            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              Fifteen years. Every leading manufacturer. One collector's vision. 
              This is a digital archive of one of the most comprehensive private collections 
              of historical miniatures in the world — preserved here for those who understand 
              that history should be held, not only read.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/catalog"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-text-inverse text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-gold-light hover:shadow-[0_0_20px_rgba(201,169,110,0.15)] transition-all duration-300"
              >
                Explore the Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/about/craftsmanship"
                className="group inline-flex items-center gap-2 px-8 py-3.5 border border-gold-border text-gold text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-gold hover:text-text-inverse transition-all duration-300"
              >
                <Eye className="w-4 h-4" />
                About the Collection
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
        </div>
      </section>

      {/* ===== FEATURED COLLECTIONS ===== */}
      <section className="py-20 md:py-28">
        <div className="container-premium">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] text-gold tracking-[0.2em] uppercase mb-2">From the Archive</p>
              <h2 className="font-display text-2xl md:text-3xl font-light tracking-tight">Curated Highlights</h2>
            </div>
            <Link to="/collections/new-arrivals" className="hidden md:flex items-center gap-1 text-xs text-muted-foreground hover:text-gold transition-colors">
              View All <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Eastern Front', brand: 'King & Country', items: '24 items', gradient: 'from-amber-950/40 to-dark-card' },
              { title: 'Napoleonic Grandeur', brand: 'First Legion', items: '18 items', gradient: 'from-blue-950/40 to-dark-card' },
              { title: 'Desert War', brand: 'Thomas Gunn', items: '12 items', gradient: 'from-yellow-950/40 to-dark-card' },
            ].map((col) => (
              <Link
                key={col.title}
                to="/catalog"
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-dark-border hover:border-gold-border hover:shadow-[0_0_20px_rgba(201,169,110,0.05)] transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                <div className="absolute inset-0 bg-dark-card/60" />
                <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                  <p className="text-[10px] text-gold tracking-[0.2em] uppercase mb-1">{col.brand}</p>
                  <h3 className="font-display text-lg font-normal mb-1 group-hover:text-gold transition-colors">{col.title}</h3>
                  <p className="text-xs text-muted-foreground">{col.items}</p>
                </div>
              </Link>
            ))}
          </div>

          <Link to="/collections/new-arrivals" className="md:hidden flex items-center justify-center gap-1 mt-6 text-xs text-muted-foreground hover:text-gold transition-colors">
            View All Collections <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* ===== BRANDS SHOWCASE ===== */}
      <section className="py-20 border-t border-dark-border">
        <div className="container-premium">
          <div className="text-center mb-12">
            <p className="text-[10px] text-gold tracking-[0.2em] uppercase mb-2">The World's Finest</p>
            <h2 className="font-display text-2xl md:text-3xl font-light tracking-tight mb-3">Brands in the Archive</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Every major name in miniature history is represented here — from the 
              pioneering workshops of London to the master artisans of Hong Kong
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              'King & Country', 'Thomas Gunn', 'John Jenkins', 'W. Britain', 'First Legion',
              'Britains Deetail', 'Huanhe', 'AeroArt', 'Imperial', 'Trophy',
            ].map((brand) => (
              <Link
                key={brand}
                to={`/brands/${brand.toLowerCase().replace(/[&/]/g, '').replace(/\s+/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '')}`}
                className="group p-6 rounded-lg bg-dark-card border border-dark-border text-center hover:border-gold/30 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-dark-elevated border border-dark-border mx-auto mb-3 flex items-center justify-center">
                  <span className="text-gold text-xs font-bold">{brand.charAt(0)}</span>
                </div>
                <p className="text-xs font-medium group-hover:text-gold transition-colors">{brand}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/brands" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-gold transition-colors">
              View All Brands <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CRAFTSMANSHIP STORY ===== */}
      <section className="py-20 md:py-28 border-t border-dark-border">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-[10px] text-gold tracking-[0.2em] uppercase mb-2">The Collector's Eye</p>
              <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-6">
                History You Can<br />
                <span className="text-gold-gradient">Hold in Your Hands</span>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                This collection was never about commerce. It was built piece by piece over 
                fifteen years — a quiet pursuit of the finest hand-painted miniatures the 
                world has produced. Each figure carries its own provenance: a limited-edition 
                run, a discontinued series, a master sculptor's final work. Together, they 
                form a record of craftsmanship that deserves to be seen.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { value: '15+', label: 'Years of Collecting' },
                  { value: '10+', label: 'World-Class Brands' },
                  { value: '100%', label: 'Hand-Painted' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-lg md:text-xl font-light text-gold">{stat.value}</p>
                    <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/about/craftsmanship"
                className="inline-flex items-center gap-2 px-6 py-3 border border-dark-border text-xs tracking-wider uppercase rounded-md hover:border-gold/30 transition-all"
              >
                Explore the Archive
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-dark-border bg-gradient-to-br from-dark-elevated to-dark-card flex items-center justify-center">
              <div className="text-center">
                <Shield className="w-12 h-12 text-gold/30 mx-auto mb-3" />
                <p className="text-xs text-muted-foreground">Craftsmanship Image</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="py-20 border-t border-dark-border">
        <div className="container-premium">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-[10px] text-gold tracking-[0.2em] uppercase mb-2">Stay in Touch</p>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-3">
              The Collector's Dispatch
            </h2>
            <p className="text-sm text-muted-foreground mb-8">
              Occasional dispatches from the archive — new acquisitions, featured 
              series, and stories from the world of historical miniatures. 
              No noise, only what matters.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
