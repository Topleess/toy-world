export default function Brands() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Brands in the Archive</h1>
        <p className="text-sm text-muted-foreground mb-12">
          Every major name in miniature history is represented here — from the 
          pioneering workshops of Hong Kong to the heritage houses of London
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <a
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group block p-8 rounded-lg border border-dark-border bg-dark-card hover:border-gold/30 transition-all duration-300"
            >
              <h3 className="text-lg font-medium mb-2 group-hover:text-gold transition-colors">{brand.name}</h3>
              <p className="text-xs text-muted-foreground mb-1">{brand.country}</p>
              <p className="text-sm text-muted-foreground/80 line-clamp-2">{brand.description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

const brands = [
  { slug: 'king-and-country', name: 'King & Country', country: '🇭🇰 Hong Kong', description: 'Pioneers of the modern historical miniature since 1984. The broadest historical palette in the industry — from Ancient Rome to the Cold War — executed with museum-quality precision.' },
  { slug: 'thomas-gunn', name: 'Thomas Gunn', country: '🇬🇧 United Kingdom', description: 'Premium hand-painted figures with a focus on WWII, WWI, and Napoleonic eras. Limited production runs and exceptional sculpting make each release a collector event.' },
  { slug: 'john-jenkins', name: 'John Jenkins Designs', country: '🇬🇧 United Kingdom', description: 'Exquisite limited-edition miniatures covering the French & Indian War, Napoleonic Wars, and Colonial campaigns. Each figure is a study in historical authenticity.' },
  { slug: 'w-britain', name: 'W. Britain', country: '🇬🇧 United Kingdom', description: 'The oldest name in toy soldiers, established 1893. A living link to the Victorian origins of miniature collecting, still producing figures of remarkable quality.' },
  { slug: 'first-legion', name: 'First Legion', country: '🇬🇧 United Kingdom', description: 'Ultra-premium hand-painted figures that redefine realism. Uncompromising detail in every face, uniform, and weapon — Napoleonic, WWII, and Ancient ranges.' },
  { slug: 'britains-deetail', name: 'Britains Deetail', country: '🇬🇧 United Kingdom', description: 'Vintage-style figures beloved by collectors for their nostalgic charm. Zulu Wars, WWII, and classic sets that defined generations of collecting.' },
  { slug: 'huanhe', name: 'Huanhe / Huahe', country: '🇨🇳 China', description: 'Chinese master artisans producing highly detailed figures in 1/30 and 1/32 scales across multiple historical periods. Exceptional value and craftsmanship.' },
  { slug: 'aeroart', name: 'AeroArt', country: '🇬🇧 United Kingdom', description: 'Specialist in WWI and WWII aviation — pilots, ground crew, and aircraft diorama pieces with extraordinary attention to period detail.' },
  { slug: 'imperial-productions', name: 'Imperial Productions', country: '🇬🇧 United Kingdom', description: 'Fine hand-painted miniatures focusing on Napoleonic, Victorian, and Colonial campaigns. Each figure carries the weight of imperial history.' },
  { slug: 'tradition-trophy', name: 'Tradition / Trophy', country: '🇬🇧 United Kingdom', description: 'Heritage brand known for classic toy soldier sets and ceremonial figures. A bridge between the old world of collecting and the new.' },
]
