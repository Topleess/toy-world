import { Link } from 'react-router-dom'

const figures = [
  { id: 'kc-egypt-001', name: 'Napoleon Bonaparte — General en Chef', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 249, status: 'Limited Edition', description: 'The young General Bonaparte at the height of the Egyptian Campaign, portrayed in his iconic grey coat and bicorne. A defining piece for any Napoleonic collection.' },
  { id: 'kc-egypt-002', name: 'French Grenadier — Marching', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 189, status: 'In Stock', description: 'A French grenadier of the Armée d\'Orient advancing through the Egyptian desert. Hand-painted with meticulous attention to the distinctive uniform of the expedition.' },
  { id: 'kc-egypt-003', name: 'Mamluk Cavalry — Charging', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 299, status: 'Limited Edition', description: 'A Mamluk horseman in full regalia, sabre raised. The fearsome cavalry that confronted Bonaparte at the Battle of the Pyramids.' },
  { id: 'kc-egypt-004', name: 'French Officer — Sabre', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 219, status: 'In Stock', description: 'A French officer directing his troops during the Egyptian campaign. The gold epaulettes and detailed sabre exemplify King & Country craftsmanship.' },
  { id: 'kc-egypt-005', name: 'Turkoman Horseman', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 279, status: 'Pre-Order', description: 'An Ottoman Turkoman auxiliary horseman, allied with the French during the Egyptian campaign. Rich fabrics and authentic weaponry.' },
  { id: 'kc-egypt-006', name: 'French Voltigeur — Skirmishing', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 179, status: 'In Stock', description: 'A voltigeur of the light infantry, trained to skirmish ahead of the main column. Perfect for diorama compositions of the desert campaign.' },
  { id: 'kc-egypt-007', name: 'Mamluk Standard Bearer', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 259, status: 'Limited Edition', description: 'A Mamluk warrior carrying the Ottoman standard into battle. The flowing silk banner and intricate armour make this a centrepiece figure.' },
  { id: 'kc-egypt-008', name: 'French Drummer Boy', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 159, status: 'In Stock', description: 'A young drummer of the Armée d\'Orient, beating the rhythm of the march across the desert. A charming and historically rich piece.' },
  { id: 'kc-egypt-009', name: 'Napoleon — At the Pyramids', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 329, status: 'Limited Edition', description: 'Bonaparte surveying the battlefield before the Battle of the Pyramids. "Soldiers, from the height of these pyramids, forty centuries look down upon you."' },
  { id: 'kc-egypt-010', name: 'French Artillery Crew — Loading', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 349, status: 'Pre-Order', description: 'A two-man artillery crew servicing a field gun. The cannon that shattered Mamluk ranks at Embabeh.' },
  { id: 'kc-egypt-011', name: 'Bedouin Scout', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 199, status: 'In Stock', description: 'A Bedouin scout on foot, wrapped in traditional desert robes. Local guides and scouts were essential to both French and Ottoman forces.' },
  { id: 'kc-egypt-012', name: 'French Infantry — Firing Line', brand: 'King & Country', era: 'Napoleon in Egypt', scale: '1/30', price: 189, status: 'In Stock', description: 'A French infantryman in firing pose, his musket raised. The backbone of Bonaparte\'s army in Egypt.' },
]

export default function KingCountryNapoleonEgypt() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <Link to="/brands/king-and-country" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <Link to="/eras/napoleonic" className="hover:text-gold transition-colors">Age of Napoleon</Link>
          <span>/</span>
          <span className="text-foreground">Napoleon in Egypt</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-lg">🇪🇬</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Napoleon in Egypt</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed mb-2">
            King & Country's masterful portrayal of Bonaparte's Egyptian Campaign (1798–1801) — 
            one of the most romantic and strategically audacious episodes in military history. 
            From the sands of the Pyramids to the streets of Cairo, these hand-painted miniatures 
            capture the clash of East and West with museum-quality precision.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <span className="text-[10px] px-2 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">
              King & Country
            </span>
            <span className="text-[10px] px-2 py-1 rounded-full bg-dark-card text-muted-foreground border border-dark-border">
              Age of Napoleon
            </span>
            <span className="text-[10px] px-2 py-1 rounded-full bg-dark-card text-muted-foreground border border-dark-border">
              1/30 Scale
            </span>
            <span className="text-[10px] px-2 py-1 rounded-full bg-dark-card text-muted-foreground border border-dark-border">
              {figures.length} Figures
            </span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {figures.map((figure) => (
            <Link
              key={figure.id}
              to={`/catalog/${figure.id}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
            >
              <div className="aspect-[4/5] bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-dark-elevated flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">📷</span>
                </div>
              </div>
              <div className="p-3 md:p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{figure.brand}</p>
                <h3 className="text-sm font-medium mb-1 group-hover:text-gold transition-colors line-clamp-1">
                  {figure.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{figure.scale} · Hand-painted</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gold">${figure.price}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${
                    figure.status === 'In Stock'
                      ? 'bg-status-instock/10 text-status-instock border-status-instock/20'
                      : figure.status === 'Limited Edition'
                      ? 'bg-gold/10 text-gold border-gold/20'
                      : 'bg-status-preorder/10 text-status-preorder border-status-preorder/20'
                  }`}>
                    {figure.status}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Historical Context Section */}
        <div className="mt-16 pt-12 border-t border-dark-border">
          <div className="max-w-3xl">
            <h2 className="text-xl font-light tracking-wider mb-4">The Egyptian Campaign — A Collector's Perspective</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                The Egyptian Campaign (1798–1801) was Napoleon Bonaparte's ambitious attempt to 
                disrupt British trade routes to India and establish French influence in the Middle East. 
                Though ultimately a military failure, it became one of the most mythologised episodes 
                of the Napoleonic era — a fusion of Enlightenment ambition, Orientalist fascination, 
                and raw imperial ambition.
              </p>
              <p>
                King & Country's "Napoleon in Egypt" series captures this unique moment with 
                extraordinary fidelity. French grenadiers in their distinctive campaign uniforms, 
                Mamluk cavalry in flowing robes and ornate armour, Ottoman auxiliaries, Bedouin 
                scouts — each figure is a window into a world where East met West on the field of battle.
              </p>
              <p>
                For the collector, this series represents a rare intersection of Napoleonic military 
                history and the visual culture of the Orient. The figures are not merely soldiers — 
                they are artefacts of a campaign that changed the course of European and Middle 
                Eastern history.
              </p>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/brands/king-and-country" className="text-xs text-gold hover:underline">
            ← All King & Country
          </Link>
          <Link to="/eras/napoleonic" className="text-xs text-gold hover:underline">
            ← Age of Napoleon
          </Link>
          <Link to="/catalog" className="text-xs text-gold hover:underline">
            ← Full Archive
          </Link>
        </div>
      </div>
    </div>
  )
}
