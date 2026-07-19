export default function Account() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">My Account</h1>
        <p className="text-sm text-muted-foreground mb-8">Manage your profile and saved items</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Saved Pieces', desc: 'Your wishlist and bookmarks' },
            { title: 'Inquiries', desc: 'Past messages and requests' },
            { title: 'Settings', desc: 'Profile and preferences' },
          ].map((item) => (
            <a
              key={item.title}
              href={`/account/${item.title.toLowerCase()}`}
              className="p-6 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all"
            >
              <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
