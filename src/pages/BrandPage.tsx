import { useParams, Link } from 'react-router-dom'
import { catalogData } from '../data/catalog'

export default function BrandPage() {
  const { slug } = useParams()
  const brand = brands.find((b) => b.slug === slug)

  if (!brand) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light mb-2">Brand Not Found</h1>
          <Link to="/brands" className="text-sm text-gold hover:underline">View all brands</Link>
        </div>
      </div>
    )
  }

  // Collect unique era + subcategory combos for this brand from catalog
  const brandSeries = catalogData
    .filter((item) => item.brand === brand.name)
    .reduce<{ era: string; subcategory: string; count: number }[]>((acc, item) => {
      const existing = acc.find((s) => s.subcategory === item.subcategory)
      if (existing) {
        existing.count++
      } else {
        acc.push({ era: item.era, subcategory: item.subcategory, count: 1 })
      }
      return acc
    }, [])

  const seriesEmojis: Record<string, string> = {
    'Napoleon in Egypt': '🇪🇬',
    'Napoleonics — British': '🔴',
    'Strictly Limited Edition': '👑',
  }

  const seriesGradients: Record<string, string> = {
    'Napoleon in Egypt': 'from-amber-900/20',
    'Napoleonics — British': 'from-red-900/20',
    'Strictly Limited Edition': 'from-yellow-900/30',
  }

  const subcategoryToSlug = (sub: string) =>
    sub.toLowerCase().replace(/[—–-]/g, '-').replace(/\s+/g, '-').replace(/-+/g, '-')

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <span className="text-foreground">{brand.name}</span>
        </div>

        {/* Brand Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">{brand.name}</h1>
            <span className="text-lg">{brand.country}</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">{brand.description}</p>
        </div>

        {/* Catalog placeholder */}
        <div className="border-t border-dark-border pt-8">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">Figures in the Archive</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Link
                key={i}
                to={`/catalog/${brand.slug}-figure-${i + 1}`}
                className="group block aspect-[3/4] rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-full h-full bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">Image</span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium truncate">{brand.name} Figure #{i + 1}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Series Name</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Brand Series — dynamic from catalog data */}
          {brandSeries.length > 0 && (
            <div className="mt-10 pt-8 border-t border-dark-border">
              <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">Series by Era</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {brandSeries.map((series) => (
                  <Link
                    key={series.subcategory}
                    to={`/brands/${slug}/${subcategoryToSlug(series.subcategory)}`}
                    className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
                  >
                    <div className={`aspect-[16/9] bg-gradient-to-br ${seriesGradients[series.subcategory] || 'from-stone-900/20'} to-dark-elevated flex items-center justify-center`}>
                      <span className="text-4xl">{seriesEmojis[series.subcategory] || '🏛️'}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{series.era}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{series.subcategory} · {series.count} Figures</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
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
