export default function Community() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Collectors' Circle</h1>
        <p className="text-sm text-muted-foreground mb-8">For those who share a passion for historical miniatures</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-dark-card border border-dark-border">
            <h3 className="text-sm font-semibold mb-2">Forum</h3>
            <p className="text-xs text-muted-foreground">Exchange knowledge, share discoveries, and discuss the art of collecting.</p>
          </div>
          <div className="p-6 rounded-lg bg-dark-card border border-dark-border">
            <h3 className="text-sm font-semibold mb-2">Exhibitions</h3>
            <p className="text-xs text-muted-foreground">Virtual showcases and curated features from the archive.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
