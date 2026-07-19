import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SlidersHorizontal, Grid3X3, List, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { catalogData, type CatalogItem } from '../data/catalog'

const ITEMS_PER_PAGE = 12

const eras = ['All', 'Ancient World', 'Medieval & Crusades', 'Age of Napoleon', 'American Civil War', 'WWI', 'WWII', 'Vietnam War', 'The Real West', 'English Civil War', 'Streets of Old Hong Kong', 'World of Dickens', 'Ceremonials', 'Berlin \'38']
const scales = ['All', '1/30', '1/32', '54mm', 'Other']
const availability = ['All', 'In Stock', 'Pre-Order', 'Limited Edition']

const brands = ['All', ...new Set(catalogData.map((item) => item.brand))].sort()

export default function Catalog() {
  const [selectedEra, setSelectedEra] = useState('All')
  const [selectedScale, setSelectedScale] = useState('All')
  const [selectedAvail, setSelectedAvail] = useState('All')
  const [selectedBrand, setSelectedBrand] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredItems = useMemo(() => {
    return catalogData.filter((item: CatalogItem) => {
      if (selectedEra !== 'All' && item.era !== selectedEra) return false
      if (selectedScale !== 'All' && item.scale !== selectedScale) return false
      if (selectedAvail !== 'All' && item.status !== selectedAvail) return false
      if (selectedBrand !== 'All' && item.brand !== selectedBrand) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.era.toLowerCase().includes(q) ||
          item.subcategory.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [selectedEra, selectedScale, selectedAvail, selectedBrand, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE))
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredItems.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredItems, currentPage])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedEra, selectedScale, selectedAvail, selectedBrand, searchQuery])

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">Archive</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-1">Archive</h1>
            <p className="text-sm text-muted-foreground">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} in the collection
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search archive..."
                className="w-48 md:w-64 pl-9 pr-3 py-2 text-xs bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 text-xs text-muted-foreground hover:text-foreground border border-dark-border rounded-md hover:border-gold/30 transition-all">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>
            <div className="hidden md:flex items-center border border-dark-border rounded-md">
              <button className="p-2 text-muted-foreground hover:text-foreground border-r border-dark-border">
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
              <button className="p-2 text-muted-foreground hover:text-foreground">
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Era filter chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {eras.map((era) => (
            <button
              key={era}
              onClick={() => setSelectedEra(era)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                selectedEra === era
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-dark-border text-muted-foreground hover:border-muted-foreground/30'
              }`}
            >
              {era}
            </button>
          ))}
        </div>

        {/* Secondary filters: Brand + Scale + Availability */}
        <div className="flex flex-wrap gap-3 mb-8">
          {/* Brand */}
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="px-3 py-1.5 text-xs bg-dark-card border border-dark-border rounded-md text-muted-foreground focus:outline-none focus:border-gold/50"
          >
            {brands.map((b) => (
              <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
            ))}
          </select>

          {/* Scale */}
          <select
            value={selectedScale}
            onChange={(e) => setSelectedScale(e.target.value)}
            className="px-3 py-1.5 text-xs bg-dark-card border border-dark-border rounded-md text-muted-foreground focus:outline-none focus:border-gold/50"
          >
            {scales.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All Scales' : s}</option>
            ))}
          </select>

          {/* Availability */}
          <select
            value={selectedAvail}
            onChange={(e) => setSelectedAvail(e.target.value)}
            className="px-3 py-1.5 text-xs bg-dark-card border border-dark-border rounded-md text-muted-foreground focus:outline-none focus:border-gold/50"
          >
            {availability.map((a) => (
              <option key={a} value={a}>{a === 'All' ? 'All Status' : a}</option>
            ))}
          </select>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-sm">No items match your filters.</p>
            <button
              onClick={() => {
                setSelectedEra('All')
                setSelectedBrand('All')
                setSelectedScale('All')
                setSelectedAvail('All')
                setSearchQuery('')
              }}
              className="mt-4 text-xs text-gold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {paginatedItems.map((item) => (
              <Link
                key={item.id}
                to={`/catalog/${item.id}`}
                className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300"
              >
                <div className="aspect-[4/5] bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-dark-elevated flex items-center justify-center">
                    <span className="text-muted-foreground text-xs">📷</span>
                  </div>
                </div>
                <div className="p-3 md:p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.brand}</p>
                  <h3 className="text-sm font-medium mb-1 group-hover:text-gold transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">{item.scale} · {item.era} · {item.subcategory}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gold">${item.price}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${
                      item.status === 'In Stock'
                        ? 'bg-status-instock/10 text-status-instock border-status-instock/20'
                        : item.status === 'Pre-Order'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center text-xs rounded-md border border-dark-border text-muted-foreground hover:border-gold/30 hover:text-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 text-xs rounded-md border transition-all ${
                  page === currentPage
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-dark-border text-muted-foreground hover:border-gold/30'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center text-xs rounded-md border border-dark-border text-muted-foreground hover:border-gold/30 hover:text-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
