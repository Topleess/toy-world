export default function CollectionPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">New Acquisitions</h1>
        <p className="text-sm text-muted-foreground mb-8">Recent additions to the archive</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <a
              key={i}
              href={`/catalog/new-${i + 1}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all"
            >
              <div className="aspect-[4/5] bg-dark-elevated flex items-center justify-center">
                <span className="text-muted-foreground text-xs">📷</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">New Acquisition #{i + 1}</p>
                <p className="text-xs text-gold mt-1">$179</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
