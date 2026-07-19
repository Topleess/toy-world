import { Link } from 'react-router-dom'

const figures = [
  { id: 'kc-brit-001', name: 'British Infantryman — Standing Firing', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman of the 95th Rifles in standing firing pose. The green jacket and Baker rifle distinguish these elite skirmishers of Wellington\'s army.' },
  { id: 'kc-brit-002', name: 'British Infantryman — Advancing', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman advancing with musket at the ready. Scarlet coat, white crossbelts, and stovepipe shako — the iconic look of Wellington\'s redcoats.' },
  { id: 'kc-brit-003', name: 'British Infantryman — Loading', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier in the act of loading his Brown Bess musket. The precise drill movements that made the British line infantry the finest in Europe.' },
  { id: 'kc-brit-004', name: 'British Infantryman — At the Ready', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman standing at the ready, bayonet fixed. Waiting for the order to advance against the French columns.' },
  { id: 'kc-brit-005', name: 'British Infantryman — Present Arms', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier presenting arms in ceremonial drill. The precision and discipline that defined the British Army of the Napoleonic Wars.' },
  { id: 'kc-brit-006', name: 'British Infantryman — Shoulder Arms', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman with musket shouldered, marching in column. The steady advance of the redcoat line that broke Napoleon\'s finest at Waterloo.' },
  { id: 'kc-brit-007', name: 'British Infantryman — Kneeling Firing', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier kneeling to fire, steadying his musket for a precise shot. The controlled volley fire that repelled French cavalry charges.' },
  { id: 'kc-brit-008', name: 'British Infantryman — Casualty', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 159, status: 'In Stock', description: 'A fallen British infantryman, struck down in battle. A poignant reminder of the human cost of the Napoleonic Wars.' },
  { id: 'kc-brit-009', name: 'British Infantryman — Wounded', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 169, status: 'In Stock', description: 'A wounded British soldier clutching his arm, still standing. The resilience of Wellington\'s army in the face of overwhelming odds.' },
  { id: 'kc-brit-010', name: 'British Infantryman — Marching', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman marching with full kit. The steady rhythm of the redcoats advancing across the fields of Belgium.' },
  { id: 'kc-brit-011', name: 'British Infantryman — Charging', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 189, status: 'In Stock', description: 'A British infantryman charging forward, bayonet levelled. The fearsome final advance that broke the Imperial Guard at Waterloo.' },
  { id: 'kc-brit-012', name: 'British Infantryman — Firing from the Hip', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier firing his Brown Bess from the hip, advancing through the smoke. The aggressive tactics that made the British infantry the terror of Europe.' },
]

export default function KingCountryNapoleonicsBritish() {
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
          <span className="text-foreground">Napoleonics — British</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-lg">🔴</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Napoleonics — British</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed mb-2">
            King & Country's tribute to the British soldier of the Napoleonic Wars — the 
            legendary redcoats who stood in line at Waterloo, fought through the Peninsula, 
            and carried Wellington's banner from Portugal to Paris. Each hand-painted 
            miniature captures the discipline, courage, and grim determination of the men 
            who defeated Napoleon.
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
            <h2 className="text-xl font-light tracking-wider mb-4">The British Soldier — A Collector's Perspective</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                The British infantryman of the Napoleonic Wars was the backbone of Wellington's 
                army — a professional soldier whose discipline and firepower made the British 
                line the most feared formation in Europe. From the sun-scorched plains of 
                Portugal to the muddy fields of Waterloo, the redcoat stood firm against 
                French columns, Russian cavalry, and Imperial Guard alike.
              </p>
              <p>
                King & Country's "Napoleonics — British" series captures the full range of 
                the British soldier's experience: the steady advance, the controlled volley, 
                the desperate charge, and the quiet aftermath of battle. Each figure is a 
                study in the craftsmanship that has made King & Country the world's leading 
                manufacturer of historical miniatures.
              </p>
              <p>
                For the collector, this series offers an unparalleled opportunity to build 
                a diorama of Wellington's army — from the 95th Rifles in their distinctive 
                green jackets to the line infantry in scarlet and white. These are not merely 
                figures; they are a tribute to the men who shaped the modern world.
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
