import { Link } from 'react-router-dom'

const figures = [
  { id: 'kc-sle-001', name: 'Napoleon at Waterloo — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 599, status: 'Limited Edition', description: 'Napoleon Bonaparte mounted on his white horse Marengo, surveying the field at Waterloo. An ultra-limited centrepiece figure with hand-painted detailing on the Emperor\'s grey coat and bicorne.' },
  { id: 'kc-sle-002', name: 'The Duke of Wellington — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 599, status: 'Limited Edition', description: 'The Iron Duke astride his charger Copenhagen, directing the Allied lines at Waterloo. A masterwork of equestrian portraiture in miniature.' },
  { id: 'kc-sle-003', name: 'Scottish Highlander — Charge of the 92nd Gordon Highlanders', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 449, status: 'Limited Edition', description: 'A Gordon Highlander charging with bayonet fixed, kilt flying. Commemorating the legendary charge at Waterloo that shattered the French Imperial Guard.' },
  { id: 'kc-sle-004', name: 'French Imperial Guard Grenadier — Waterloo', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 429, status: 'Limited Edition', description: 'A grenadier of the Old Guard in full parade uniform, standing firm at Waterloo. The last reserve of the Emperor, never defeated until that fateful day.' },
  { id: 'kc-sle-005', name: 'British Life Guard — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 499, status: 'Limited Edition', description: 'A British Life Guards officer in gleaming silver helmet and scarlet tunic. The elite cavalry that charged alongside the Union Brigade at Waterloo.' },
  { id: 'kc-sle-006', name: 'Napoleon — The Emperor in Coronation Robes', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 549, status: 'Limited Edition', description: 'Napoleon I in his magnificent coronation regalia — purple velvet, gold laurels, and the Imperial Eagle. A strictly limited ceremonial masterpiece.' },
  { id: 'kc-sle-007', name: 'French Cuirassier — Waterloo', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 479, status: 'Limited Edition', description: 'A French heavy cavalryman in polished breastplate and brass helmet. The iron men of Napoleon\'s cavalry who charged the British squares at Waterloo.' },
  { id: 'kc-sle-008', name: 'Marshal Ney — At the Head of the Guard', brand: 'King & Country', era: 'Strictly Limited Edition', scale: '1/30', price: 529, status: 'Limited Edition', description: 'Marshal Michel Ney, "the bravest of the brave", leading the final assault of the Imperial Guard. A strictly limited tribute to Napoleon\'s most fearless commander.' },
]

export default function KingCountryStrictlyLimited() {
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
          <span className="text-foreground">Strictly Limited Edition</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">👑</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Strictly Limited Edition</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            The rarest and most exclusive figures from King & Country. Each piece is produced in strictly limited quantities, 
            making them the crown jewels of any serious collection. These are investment-grade miniatures — once sold out, 
            they appreciate on the secondary market.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {figures.map((fig) => (
            <Link
              key={fig.id}
              to={`/catalog/${fig.id}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-yellow-900/20 to-dark-elevated flex items-center justify-center">
                <div className="text-center p-4">
                  <span className="text-4xl block mb-2">👑</span>
                  <span className="text-[10px] uppercase tracking-widest text-gold/60">Strictly Limited</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium group-hover:text-gold transition-colors leading-relaxed">{fig.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">{fig.scale}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs text-gold font-medium">${fig.price}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded-full">Limited Edition</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{fig.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Back link */}
        <div className="mt-12 text-center">
          <Link
            to="/brands/king-and-country"
            className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold/80 transition-colors"
          >
            ← Back to King & Country
          </Link>
        </div>
      </div>
    </div>
  )
}
