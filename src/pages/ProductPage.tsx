import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Share2, ChevronLeft, ChevronRight, Shield, Truck, RotateCcw } from 'lucide-react'

export default function ProductPage() {
  const [currentImage, setCurrentImage] = useState(0)

  const images = Array.from({ length: 6 }).map((_, i) => ({
    src: `/uploads/product-${i + 1}.jpg`,
    alt: `Product view ${i + 1}`,
  }))

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-gold transition-colors">WWII</Link>
          <span>/</span>
          <span className="text-foreground">German Grenadier</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] rounded-lg bg-dark-card border border-dark-border overflow-hidden mb-3">
              <div className="w-full h-full bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center">
                <span className="text-muted-foreground text-sm">📷 Product Image</span>
              </div>
              {/* Nav arrows */}
              <button className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
              {/* Wishlist */}
              <button className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`w-16 h-16 rounded-md border overflow-hidden transition-all ${
                    i === currentImage ? 'border-gold ring-1 ring-gold/30' : 'border-dark-border hover:border-muted-foreground/30'
                  }`}
                >
                  <div className="w-full h-full bg-dark-elevated flex items-center justify-center">
                    <span className="text-muted-foreground text-[8px]">📷</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">King & Country</p>
              <h1 className="text-2xl md:text-3xl font-light tracking-tight mb-2">WWII German Grenadier</h1>
              <p className="text-sm text-muted-foreground mb-4">1/30 Scale · Hand-painted · Limited Edition</p>
              <p className="text-2xl font-semibold text-gold mb-4">$189</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                A masterfully crafted figure from the King & Country WWII range. 
                Every detail — from the folds of the greatcoat to the weathering on 
                the equipment — reflects the workshop's commitment to historical accuracy.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 mb-8">
              <button className="w-full py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
                Add to Wishlist
              </button>
              <button className="flex items-center justify-center gap-2 w-full py-3 border border-dark-border text-sm text-muted-foreground rounded-md hover:border-gold/30 hover:text-foreground transition-all">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {/* Info */}
            <div className="space-y-3 border-t border-dark-border pt-6">
              {[
                { icon: Shield, label: 'Authenticity Guaranteed', desc: 'Certificate of provenance included' },
                { icon: Truck, label: 'Secure Delivery', desc: 'Insured worldwide shipping' },
                { icon: RotateCcw, label: "Collector's Assurance", desc: '30-day satisfaction guarantee' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="w-4 h-4 text-gold mt-0.5" />
                  <div>
                    <p className="text-xs font-medium">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
