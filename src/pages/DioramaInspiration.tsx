export default function DioramaInspiration() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Diorama Inspiration</h1>
        <p className="text-sm text-muted-foreground mb-8">Scenes and settings from the collecting community</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-lg bg-dark-card border border-dark-border flex items-center justify-center">
              <span className="text-muted-foreground text-xs">Diorama #{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
