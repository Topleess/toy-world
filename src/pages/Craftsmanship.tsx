export default function Craftsmanship() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Craftsmanship</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-12">
            Every figure in this archive began as a sculptor's interpretation of history 
            and was finished by hand — brushstroke by brushstroke — in workshops that 
            have perfected their craft over decades.
          </p>
          <div className="space-y-8">
            {[
              { title: 'Sculpting', desc: 'Master sculptors spend weeks researching historical uniforms, equipment, and posture before creating the master pattern.' },
              { title: 'Mold Making', desc: 'Silicone molds capture every detail of the original sculpture, from the texture of a wool greatcoat to the buckle of a cartridge box.' },
              { title: 'Casting', desc: 'High-quality metal alloys and resins are precision-cast, then hand-finished to remove any imperfections.' },
              { title: 'Hand Painting', desc: 'Skilled artisans apply multiple layers of acrylic paint, often using magnifying lenses to achieve museum-quality detail.' },
              { title: 'Quality Control', desc: 'Each figure is individually inspected before being numbered and documented for the archive.' },
            ].map((step, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-lg bg-dark-card border border-dark-border">
                <span className="text-gold text-lg font-light w-8 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
