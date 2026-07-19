import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import Brands from './pages/Brands'
import BrandPage from './pages/BrandPage'
import CollectionPage from './pages/CollectionPage'
import EraPage from './pages/EraPage'
import KingCountryNapoleonEgypt from './pages/KingCountryNapoleonEgypt'
import KingCountryNapoleonicsBritish from './pages/KingCountryNapoleonicsBritish'
import KingCountryStrictlyLimited from './pages/KingCountryStrictlyLimited'
import ScalePage from './pages/ScalePage'
import About from './pages/About'
import Craftsmanship from './pages/Craftsmanship'
import Sustainability from './pages/Sustainability'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import CollectorGuide from './pages/CollectorGuide'
import DioramaInspiration from './pages/DioramaInspiration'
import Community from './pages/Community'
import Wishlist from './pages/Wishlist'
import Account from './pages/Account'
import NotFound from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Home /> },

          // Catalog
          { path: 'catalog', element: <Catalog /> },
          { path: 'catalog/:slug', element: <ProductPage /> },

          // Brands
          { path: 'brands', element: <Brands /> },
          { path: 'brands/:slug', element: <BrandPage /> },

          // Collections
          { path: 'collections/:type', element: <CollectionPage /> },

          // Eras
          { path: 'eras/:era', element: <EraPage /> },

          // Brand + Era sub-pages
          { path: 'brands/king-and-country/napoleon-in-egypt', element: <KingCountryNapoleonEgypt /> },
          { path: 'brands/king-and-country/napoleonics-british', element: <KingCountryNapoleonicsBritish /> },
          { path: 'brands/king-and-country/strictly-limited-edition', element: <KingCountryStrictlyLimited /> },

          // Scales
          { path: 'scales/:scale', element: <ScalePage /> },

          // About
          { path: 'about', element: <About /> },
          { path: 'about/our-story', element: <About /> },
          { path: 'about/craftsmanship', element: <Craftsmanship /> },
          { path: 'about/partnerships', element: <About /> },
          { path: 'about/sustainability', element: <Sustainability /> },

          // Blog
          { path: 'blog', element: <Blog /> },

          // Collectors
          { path: 'collectors/guide', element: <CollectorGuide /> },
          { path: 'collectors/diorama-inspiration', element: <DioramaInspiration /> },
          { path: 'collectors/community', element: <Community /> },

          // Contact
          { path: 'contact', element: <Contact /> },

          // Account
          { path: 'account', element: <Account /> },
          { path: 'account/wishlist', element: <Wishlist /> },
          { path: 'account/orders', element: <Account /> },
          { path: 'account/settings', element: <Account /> },

          // 404
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])
