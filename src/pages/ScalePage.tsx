export default function ScalePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">1/30 Scale</h1>
        <p className="text-sm text-muted-foreground mb-8">
          The most celebrated scale in historical miniature collecting — large enough 
          for exceptional detail, compact enough for a comprehensive collection
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <a
              key={i}
              href={`/catalog/scale-${i + 1}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all"
            >
              <div className="aspect-[4/5] bg-dark-elevated flex items-center justify-center">
                <span className="text-muted-foreground text-xs">📷</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">1/30 Figure #{i + 1}</p>
                <p className="text-xs text-gold mt-1">$199</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
