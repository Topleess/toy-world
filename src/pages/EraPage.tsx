import { useParams, Link } from 'react-router-dom'

const eraData: Record<string, { title: string; description: string; subcategories?: { title: string; path: string; emoji: string; count: string }[] }> = {
  wwii: {
    title: 'WWII',
    description: 'The most comprehensive coverage of World War II in miniature — all theatres, all major combatants, represented through the finest hand-painted figures from King & Country, Thomas Gunn, First Legion, and beyond.',
  },
  napoleonic: {
    title: 'Age of Napoleon',
    description: 'From the Italian campaign to Waterloo — the Napoleonic Wars brought to life in miniature. French, British, Austrian, Russian, Prussian, and allied forces across two decades of conflict that reshaped Europe.',
    subcategories: [
      { title: 'Napoleon in Egypt', path: '/brands/king-and-country/napoleon-in-egypt', emoji: '🇪🇬', count: '12 Figures · King & Country' },
    ],
  },
  'ancient-world': {
    title: 'Ancient World',
    description: 'Rome, Greece, Egypt, and the ancient empires — the dawn of military history in miniature.',
  },
  medieval: {
    title: 'Medieval & Crusades',
    description: 'Knights, crusaders, and medieval armies — the age of chivalry and faith in miniature.',
  },
  'american-civil-war': {
    title: 'American Civil War',
    description: 'Union and Confederate forces in the war that defined America.',
  },
  wwi: {
    title: 'WWI',
    description: 'The Great War in miniature — from the trenches of the Western Front to the deserts of Palestine.',
  },
  'vietnam-war': {
    title: 'Vietnam War',
    description: 'The conflict in Southeast Asia through the lens of historical miniatures.',
  },
  'the-real-west': {
    title: 'The Real West',
    description: 'The American frontier — cowboys, Native Americans, cavalry, and outlaws.',
  },
}

export default function EraPage() {
  const { era } = useParams<{ era: string }>()
  const data = era ? eraData[era] : undefined

  if (!data) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light mb-2">Era Not Found</h1>
          <Link to="/catalog" className="text-sm text-gold hover:underline">Browse the Archive</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-gold transition-colors">Archive</Link>
          <span>/</span>
          <span className="text-foreground">{data.title}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">{data.title}</h1>
        <p className="text-sm text-muted-foreground mb-8 max-w-3xl leading-relaxed">
          {data.description}
        </p>

        {/* Subcategories */}
        {data.subcategories && data.subcategories.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-4">Subcategories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.subcategories.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
                >
                  <div className="aspect-[16/9] bg-gradient-to-br from-amber-900/20 to-dark-elevated flex items-center justify-center">
                    <span className="text-4xl">{sub.emoji}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{sub.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{sub.count}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Figures grid */}
        <div className="border-t border-dark-border pt-8">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">Figures in this Era</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Link
                key={i}
                to={`/catalog/${era}-${i + 1}`}
                className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all"
              >
                <div className="aspect-[4/5] bg-dark-elevated flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">📷</span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">{data.title} Figure #{i + 1}</p>
                  <p className="text-xs text-gold mt-1">$189</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
