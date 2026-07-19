export default function Sustainability() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Preservation</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            A collection of this scale carries a responsibility — to preserve not only 
            the figures themselves but the knowledge and craft they represent.
          </p>
          <div className="space-y-4">
            {[
              { title: 'Documentation', desc: 'Every piece is catalogued with its provenance, series history, and production details — ensuring the record outlasts the collection.' },
              { title: 'Conservation', desc: 'Figures are stored in climate-controlled conditions, protected from light degradation and handled with archival care.' },
              { title: 'Knowledge Sharing', desc: 'This digital archive exists so that collectors, historians, and enthusiasts can study these pieces long after they have left the market.' },
              { title: 'Supply Chain Transparency', desc: 'Every figure can be traced back to its foundry and painter, preserving the story of its making.' },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-lg bg-dark-card border border-dark-border">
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
