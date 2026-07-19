export default function Blog() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Journal</h1>
        <p className="text-sm text-muted-foreground mb-8">Notes from the archive — collecting, craftsmanship, and history</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'How to Start a Collection', category: 'Guide', date: 'Mar 15, 2025' },
            { title: 'Investing in Collectible Miniatures', category: 'Market', date: 'Mar 10, 2025' },
            { title: 'Inside the King & Country Workshop', category: 'Craftsmanship', date: 'Mar 5, 2025' },
            { title: 'Diorama Building for Beginners', category: 'Tutorial', date: 'Feb 28, 2025' },
            { title: 'The History of Toy Soldiers', category: 'Heritage', date: 'Feb 20, 2025' },
            { title: 'Top 10 Limited Editions of 2024', category: 'Collections', date: 'Feb 15, 2025' },
          ].map((post, i) => (
            <article key={i} className="group p-6 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all cursor-pointer">
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mb-3">
                <span className="text-gold">{post.category}</span>
                <span>·</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{post.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
