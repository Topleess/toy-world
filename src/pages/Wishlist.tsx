export default function Wishlist() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Saved Pieces</h1>
        <p className="text-sm text-muted-foreground mb-8">Figures you have marked for future reference</p>
        <div className="text-center py-16">
          <p className="text-muted-foreground text-sm mb-4">Your saved list is empty</p>
          <a href="/catalog" className="inline-block px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
            Browse the Archive
          </a>
        </div>
      </div>
    </div>
  )
}
