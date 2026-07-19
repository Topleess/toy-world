export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Contact</h1>
          <p className="text-sm text-muted-foreground mb-8">
            Whether you have a question about a specific piece, wish to share knowledge 
            about a series, or are interested in the collection — we welcome your message
          </p>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Name</label>
                <input type="text" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Email</label>
                <input type="email" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Subject</label>
              <input type="text" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="How can we help?" />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Message</label>
              <textarea rows={5} className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground resize-none" placeholder="Your message..." />
            </div>
            <button type="submit" className="px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
