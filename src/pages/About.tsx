import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">About the Collection</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            This is not a store. It is a digital archive — a record of one of the most 
            extensive private collections of historical miniatures assembled anywhere in 
            the world. Gathered over fifteen years, piece by piece, it represents a quiet 
            obsession with craftsmanship, historical accuracy, and the art of the 
            hand-painted figure.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            The collection spans every major manufacturer: from the pioneering workshops 
            of King & Country in Hong Kong to the ultra-premium artisans of First Legion, 
            from the heritage of W. Britain (established 1893) to the limited-edition 
            mastery of Thomas Gunn and John Jenkins Designs. Every piece has been selected 
            with a collector's eye — retired figures, discontinued series, limited editions 
            with documented provenance. The collection includes works from Britains Deetail, 
            Huanhe, AeroArt, Imperial Productions, and others — each a thread in the larger 
            tapestry of miniature history.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            History should not only be read about. It should be held, studied, and passed 
            on. This archive exists for those who understand that a miniature is never 
            just a miniature — it is a fragment of an era, preserved in metal and paint.
          </p>
          <div className="grid grid-cols-3 gap-6 mb-12">
            {[
              { value: '15+', label: 'Years of Collecting' },
              { value: '10+', label: 'World-Class Brands' },
              { value: '100%', label: 'Hand-Painted' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-lg bg-dark-card border border-dark-border">
                <p className="text-2xl md:text-3xl font-light text-gold mb-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 leading-relaxed italic">
            Whether you are a seasoned collector, a historian, or simply someone who 
            values exceptional craftsmanship — you are welcome here. Browse the eras, 
            explore the brands, and discover what fifteen years of dedicated collecting 
            can preserve.
          </p>
        </div>
      </div>
    </div>
  )
}
