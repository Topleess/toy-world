export default function CollectorGuide() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Collector's Guide</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            Notes on the art and craft of collecting historical miniatures — from 
            understanding scales to preserving a lifetime collection.
          </p>
          <div className="space-y-4">
            {[
              { title: 'Understanding Scales', desc: '1/30, 1/32, 54mm — what they mean and how they shape a collection.' },
              { title: 'Caring for Your Collection', desc: 'Storage, display, and conservation practices that preserve both beauty and value.' },
              { title: 'Limited Editions & Rarity', desc: "What determines a figure's place in the market and its long-term significance." },
              { title: 'Building Your First Diorama', desc: 'A step-by-step guide to creating scenes that do justice to the figures.' },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-lg bg-dark-card border border-dark-border cursor-pointer hover:border-gold/30 transition-all">
                <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
