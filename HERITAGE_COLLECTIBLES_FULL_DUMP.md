# Heritage Collectibles — Полный дамп проекта

## 📁 Структура проекта

```
src/
├── App.tsx
├── main.tsx
├── router.tsx
├── index.css
├── lib/
│   └── utils.ts
├── data/
│   └── catalog.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   └── BottomNav.tsx
│   └── ui/
│       ├── button.tsx
│       └── card.tsx
└── pages/
    ├── Home.tsx
    ├── Catalog.tsx
    ├── ProductPage.tsx
    ├── Brands.tsx
    ├── BrandPage.tsx
    ├── CollectionPage.tsx
    ├── EraPage.tsx
    ├── ScalePage.tsx
    ├── About.tsx
    ├── Craftsmanship.tsx
    ├── Sustainability.tsx
    ├── Contact.tsx
    ├── Blog.tsx
    ├── CollectorGuide.tsx
    ├── DioramaInspiration.tsx
    ├── Community.tsx
    ├── Wishlist.tsx
    ├── Account.tsx
    ├── NotFound.tsx
    ├── KingCountryNapoleonEgypt.tsx
    ├── KingCountryNapoleonicsBritish.tsx
    └── KingCountryStrictlyLimited.tsx
```

---

## 📄 index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Heritage Collectibles — Premium Historical Miniatures</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 📄 package.json

```json
{
  "name": "ecosystem-platform",
  "private": true,
  "version": "1.0.0",
  "packageManager": "pnpm@10.33.2",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "3.10.0",
    "@lork/sdk": "file:vendor/lork-sdk-0.2.7.tgz",
    "@radix-ui/react-accordion": "1.2.12",
    "@radix-ui/react-aspect-ratio": "1.1.8",
    "@radix-ui/react-avatar": "1.1.11",
    "@radix-ui/react-checkbox": "1.3.3",
    "@radix-ui/react-collapsible": "1.1.12",
    "@radix-ui/react-context-menu": "2.2.16",
    "@radix-ui/react-dialog": "1.1.15",
    "@radix-ui/react-dropdown-menu": "2.1.16",
    "@radix-ui/react-hover-card": "1.1.15",
    "@radix-ui/react-label": "2.1.8",
    "@radix-ui/react-menubar": "1.1.16",
    "@radix-ui/react-navigation-menu": "1.2.14",
    "@radix-ui/react-popover": "1.1.15",
    "@radix-ui/react-progress": "1.1.8",
    "@radix-ui/react-radio-group": "1.3.8",
    "@radix-ui/react-scroll-area": "1.2.10",
    "@radix-ui/react-select": "2.2.6",
    "@radix-ui/react-separator": "1.1.8",
    "@radix-ui/react-slider": "1.3.6",
    "@radix-ui/react-slot": "1.2.4",
    "@radix-ui/react-switch": "1.2.6",
    "@radix-ui/react-tabs": "1.1.13",
    "@radix-ui/react-toast": "1.2.15",
    "@radix-ui/react-toggle": "1.1.10",
    "@radix-ui/react-tooltip": "1.2.8",
    "@react-three/drei": "9.122.0",
    "@react-three/fiber": "8.18.0",
    "@react-three/postprocessing": "2.19.1",
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "cmdk": "1.1.1",
    "date-fns": "4.1.0",
    "embla-carousel-react": "8.6.0",
    "framer-motion": "12.26.2",
    "input-otp": "1.4.2",
    "lucide-react": "0.487.0",
    "next-themes": "0.4.6",
    "react": "19.2.5",
    "react-day-picker": "9.14.0",
    "react-dom": "19.2.5",
    "react-hook-form": "7.74.0",
    "react-router-dom": "7.14.2",
    "recharts": "2.15.4",
    "sonner": "1.7.4",
    "tailwind-merge": "3.4.0",
    "tailwindcss-animate": "1.0.7",
    "three": "0.170.0",
    "vaul": "1.1.2",
    "zod": "3.25.76",
    "zustand": "5.0.12"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.18",
    "@types/react": "19.2.14",
    "@types/react-dom": "19.2.3",
    "@types/three": "0.170.0",
    "@vitejs/plugin-react": "4.7.0",
    "tailwindcss": "4.1.18",
    "typescript": "5.7.3",
    "vite": "6.4.2"
  }
}
```

---

## 📄 vite.config.ts

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  cacheDir: '.vite',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    include: ['react-router-dom', 'react-router'],
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: { overlay: false },
    fs: {},
  },
})
```

---

## 📄 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": false,
    "noImplicitAny": false,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 📄 src/main.tsx

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
```

---

## 📄 src/App.tsx

```tsx
import { Outlet } from 'react-router-dom'

export default function App() {
  return <Outlet />
}
```

---

## 📄 src/router.tsx

```tsx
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
          { path: 'catalog', element: <Catalog /> },
          { path: 'catalog/:slug', element: <ProductPage /> },
          { path: 'brands', element: <Brands /> },
          { path: 'brands/:slug', element: <BrandPage /> },
          { path: 'collections/:type', element: <CollectionPage /> },
          { path: 'eras/:era', element: <EraPage /> },
          { path: 'brands/king-and-country/napoleon-in-egypt', element: <KingCountryNapoleonEgypt /> },
          { path: 'brands/king-and-country/napoleonics-british', element: <KingCountryNapoleonicsBritish /> },
          { path: 'brands/king-and-country/strictly-limited-edition', element: <KingCountryStrictlyLimited /> },
          { path: 'scales/:scale', element: <ScalePage /> },
          { path: 'about', element: <About /> },
          { path: 'about/our-story', element: <About /> },
          { path: 'about/craftsmanship', element: <Craftsmanship /> },
          { path: 'about/partnerships', element: <About /> },
          { path: 'about/sustainability', element: <Sustainability /> },
          { path: 'blog', element: <Blog /> },
          { path: 'collectors/guide', element: <CollectorGuide /> },
          { path: 'collectors/diorama-inspiration', element: <DioramaInspiration /> },
          { path: 'collectors/community', element: <Community /> },
          { path: 'contact', element: <Contact /> },
          { path: 'account', element: <Account /> },
          { path: 'account/wishlist', element: <Wishlist /> },
          { path: 'account/orders', element: <Account /> },
          { path: 'account/settings', element: <Account /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])
```

---

## 📄 src/index.css

```css
@import "tailwindcss";

@theme {
  --font-display: 'Cormorant Garamond', 'Georgia', 'Times New Roman', serif;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', 'Menlo', monospace;

  --color-dark-bg: #0A0A0F;
  --color-dark-card: #16161D;
  --color-dark-elevated: #1A1A20;
  --color-dark-border: #2A2A30;
  --color-dark-hover: #22222A;

  --color-gold: #C9A96E;
  --color-gold-light: #D4AF37;
  --color-gold-muted: #B8956B;
  --color-gold-dark: #8A7530;
  --color-gold-glow: rgba(201, 169, 110, 0.12);
  --color-gold-border: rgba(201, 169, 110, 0.15);

  --color-text-primary: #F0ECE6;
  --color-text-secondary: #8A8F98;
  --color-text-muted: #6A6F78;
  --color-text-inverse: #0A0A0F;

  --color-status-instock: #22c55e;
  --color-status-preorder: #eab308;
  --color-status-soldout: #6b7280;
  --color-status-discontinued: #4b5563;

  --glass-bg: rgba(22, 22, 29, 0.85);
  --glass-border: rgba(255, 255, 255, 0.05);
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);

  --color-background: #0A0A0F;
  --color-foreground: #F0ECE6;
  --color-card: #16161D;
  --color-card-foreground: #F0ECE6;
  --color-popover: #1A1A20;
  --color-popover-foreground: #F0ECE6;
  --color-primary: #C9A96E;
  --color-primary-foreground: #0A0A0F;
  --color-secondary: #1A1A20;
  --color-secondary-foreground: #F0ECE6;
  --color-muted: #1A1A20;
  --color-muted-foreground: #6A6F78;
  --color-accent: #C9A96E;
  --color-accent-foreground: #0A0A0F;
  --color-destructive: #ef4444;
  --color-destructive-foreground: #F0ECE6;
  --color-border: #2A2A30;
  --color-input: #2A2A30;
  --color-ring: #C9A96E;
  --radius: 0.375rem;
}

@layer base {
  * {
    border-color: var(--color-border);
    scrollbar-width: thin;
    scrollbar-color: #2A2A30 transparent;
  }
  html { scroll-behavior: smooth; }
  body {
    background-color: var(--color-dark-bg);
    color: var(--color-text-primary);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }
  ::selection {
    background-color: var(--color-gold);
    color: var(--color-text-inverse);
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
    font-weight: 400;
    letter-spacing: -0.01em;
  }
  h1 { font-weight: 300; letter-spacing: -0.02em; }
  .nav-link {
    font-family: var(--font-sans);
    font-size: 0.8125rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-weight: 500;
  }
  .price-mono {
    font-family: var(--font-mono);
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.02em;
  }
  .sku-mono {
    font-family: var(--font-mono);
    font-size: 0.6875rem;
    letter-spacing: 0.04em;
    color: var(--color-text-muted);
  }
  .glass {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
  }
  .glass-light {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.05);
  }
  .text-gold-gradient {
    background: linear-gradient(135deg, #C9A96E 0%, #D4AF37 50%, #B8956B 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .border-gold-glow {
    border-color: var(--color-gold);
    box-shadow: 0 0 20px var(--color-gold-glow);
  }
  .container-premium {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }
  @media (min-width: 640px) { .container-premium { padding: 0 2rem; } }
  @media (min-width: 1024px) { .container-premium { padding: 0 3rem; } }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  img { transition: opacity 0.3s ease; }
  img[loading="lazy"] { opacity: 0; }
  img[loading="lazy"].loaded, img[loading="lazy"][complete] { opacity: 1; }
}
```

---

## 📄 src/lib/utils.ts

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## 📄 src/data/catalog.ts

```ts
export interface CatalogItem {
  id: string
  name: string
  brand: string
  era: string
  subcategory: string
  scale: string
  price: number
  status: 'In Stock' | 'Pre-Order' | 'Limited Edition'
  description: string
  image?: string
}

export const catalogData: CatalogItem[] = [
  // ─── King & Country — Age of Napoleon » Napoleon in Egypt ───
  { id: 'kc-egypt-001', name: 'Napoleon Bonaparte — General en Chef', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 249, status: 'Limited Edition', description: 'The young General Bonaparte at the height of the Egyptian Campaign, portrayed in his iconic grey coat and bicorne. A defining piece for any Napoleonic collection.' },
  { id: 'kc-egypt-002', name: 'French Grenadier — Marching', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 189, status: 'In Stock', description: 'A French grenadier of the Armée d\'Orient advancing through the Egyptian desert. Hand-painted with meticulous attention to the distinctive uniform of the expedition.' },
  { id: 'kc-egypt-003', name: 'Mamluk Cavalry — Charging', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 299, status: 'Limited Edition', description: 'A Mamluk horseman in full regalia, sabre raised. The fearsome cavalry that confronted Bonaparte at the Battle of the Pyramids.' },
  { id: 'kc-egypt-004', name: 'French Officer — Sabre', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 219, status: 'In Stock', description: 'A French officer directing his troops during the Egyptian campaign. The gold epaulettes and detailed sabre exemplify King & Country craftsmanship.' },
  { id: 'kc-egypt-005', name: 'Turkoman Horseman', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 279, status: 'Pre-Order', description: 'An Ottoman Turkoman auxiliary horseman, allied with the French during the Egyptian campaign. Rich fabrics and authentic weaponry.' },
  { id: 'kc-egypt-006', name: 'French Voltigeur — Skirmishing', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 179, status: 'In Stock', description: 'A voltigeur of the light infantry, trained to skirmish ahead of the main column. Perfect for diorama compositions of the desert campaign.' },
  { id: 'kc-egypt-007', name: 'Mamluk Standard Bearer', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 259, status: 'Limited Edition', description: 'A Mamluk warrior carrying the Ottoman standard into battle. The flowing silk banner and intricate armour make this a centrepiece figure.' },
  { id: 'kc-egypt-008', name: 'French Drummer Boy', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 159, status: 'In Stock', description: 'A young drummer of the Armée d\'Orient, beating the rhythm of the march across the desert. A charming and historically rich piece.' },
  { id: 'kc-egypt-009', name: 'Napoleon — At the Pyramids', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 329, status: 'Limited Edition', description: 'Bonaparte surveying the battlefield before the Battle of the Pyramids. "Soldiers, from the height of these pyramids, forty centuries look down upon you."' },
  { id: 'kc-egypt-010', name: 'French Artillery Crew — Loading', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 349, status: 'Pre-Order', description: 'A two-man artillery crew servicing a field gun. The cannon that shattered Mamluk ranks at Embabeh.' },
  { id: 'kc-egypt-011', name: 'Bedouin Scout', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 199, status: 'In Stock', description: 'A Bedouin scout on foot, wrapped in traditional desert robes. Local guides and scouts were essential to both French and Ottoman forces.' },
  { id: 'kc-egypt-012', name: 'French Infantry — Firing Line', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleon in Egypt', scale: '1/30', price: 189, status: 'In Stock', description: 'A French infantryman in firing pose, his musket raised. The backbone of Bonaparte\'s army in Egypt.' },

  // ─── King & Country — Age of Napoleon » Napoleonics — British ───
  { id: 'kc-brit-001', name: 'British Infantryman — Standing Firing', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman of the 95th Rifles in standing firing pose. The green jacket and Baker rifle distinguish these elite skirmishers of Wellington\'s army.' },
  { id: 'kc-brit-002', name: 'British Infantryman — Advancing', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman advancing with musket at the ready. Scarlet coat, white crossbelts, and stovepipe shako — the iconic look of Wellington\'s redcoats.' },
  { id: 'kc-brit-003', name: 'British Infantryman — Loading', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier in the act of loading his Brown Bess musket. The precise drill movements that made the British line infantry the finest in Europe.' },
  { id: 'kc-brit-004', name: 'British Infantryman — At the Ready', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman standing at the ready, bayonet fixed. Waiting for the order to advance against the French columns.' },
  { id: 'kc-brit-005', name: 'British Infantryman — Present Arms', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier presenting arms in ceremonial drill. The precision and discipline that defined the British Army of the Napoleonic Wars.' },
  { id: 'kc-brit-006', name: 'British Infantryman — Shoulder Arms', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman with musket shouldered, marching in column. The steady advance of the redcoat line that broke Napoleon\'s finest at Waterloo.' },
  { id: 'kc-brit-007', name: 'British Infantryman — Kneeling Firing', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier kneeling to fire, steadying his musket for a precise shot. The controlled volley fire that repelled French cavalry charges.' },
  { id: 'kc-brit-008', name: 'British Infantryman — Casualty', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 159, status: 'In Stock', description: 'A fallen British infantryman, struck down in battle. A poignant reminder of the human cost of the Napoleonic Wars.' },
  { id: 'kc-brit-009', name: 'British Infantryman — Wounded', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 169, status: 'In Stock', description: 'A wounded British soldier clutching his arm, still standing. The resilience of Wellington\'s army in the face of overwhelming odds.' },
  { id: 'kc-brit-010', name: 'British Infantryman — Marching', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British infantryman marching with full kit. The steady rhythm of the redcoats advancing across the fields of Belgium.' },
  { id: 'kc-brit-011', name: 'British Infantryman — Charging', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 189, status: 'In Stock', description: 'A British infantryman charging forward, bayonet levelled. The fearsome final advance that broke the Imperial Guard at Waterloo.' },
  { id: 'kc-brit-012', name: 'British Infantryman — Firing from the Hip', brand: 'King & Country', era: 'Age of Napoleon', subcategory: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier firing his Brown Bess from the hip, advancing through the smoke. The aggressive tactics that defined Wellington\'s counter-attacks.' },

  // ─── King & Country — Strictly Limited Edition ───
  { id: 'kc-sle-001', name: 'Napoleon at Waterloo — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 599, status: 'Limited Edition', description: 'Napoleon Bonaparte mounted on his white horse Marengo, surveying the field at Waterloo. An ultra-limited centrepiece figure with hand-painted detailing on the Emperor\'s grey coat and bicorne.' },
  { id: 'kc-sle-002', name: 'The Duke of Wellington — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 599, status: 'Limited Edition', description: 'The Iron Duke astride his charger Copenhagen, directing the Allied lines at Waterloo. A masterwork of equestrian portraiture in miniature.' },
  { id: 'kc-sle-003', name: 'Scottish Highlander — Charge of the 92nd Gordon Highlanders', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 449, status: 'Limited Edition', description: 'A Gordon Highlander charging with bayonet fixed, kilt flying. Commemorating the legendary charge at Waterloo that shattered the French Imperial Guard.' },
  { id: 'kc-sle-004', name: 'French Imperial Guard Grenadier — Waterloo', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 429, status: 'Limited Edition', description: 'A grenadier of the Old Guard in full parade uniform, standing firm at Waterloo. The last reserve of the Emperor, never defeated until that fateful day.' },
  { id: 'kc-sle-005', name: 'British Life Guard — Mounted', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 499, status: 'Limited Edition', description: 'A British Life Guards officer in gleaming silver helmet and scarlet tunic. The elite cavalry that charged alongside the Union Brigade at Waterloo.' },
  { id: 'kc-sle-006', name: 'Napoleon — The Emperor in Coronation Robes', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 549, status: 'Limited Edition', description: 'Napoleon I in his magnificent coronation regalia — purple velvet, gold laurels, and the Imperial Eagle. A strictly limited ceremonial masterpiece.' },
  { id: 'kc-sle-007', name: 'French Cuirassier — Waterloo', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 479, status: 'Limited Edition', description: 'A French heavy cavalryman in polished breastplate and brass helmet. The iron men of Napoleon\'s cavalry who charged the British squares at Waterloo.' },
  { id: 'kc-sle-008', name: 'Marshal Ney — At the Head of the Guard', brand: 'King & Country', era: 'Strictly Limited Edition', subcategory: 'Strictly Limited Edition', scale: '1/30', price: 529, status: 'Limited Edition', description: 'Marshal Michel Ney, "the bravest of the brave", leading the final assault of the Imperial Guard. A strictly limited tribute to Napoleon\'s most fearless commander.' },
]
```

---

## 📄 src/components/layout/Layout.tsx

```tsx
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import BottomNav from './BottomNav'

export default function Layout() {
  return (
    <div className="min-h-screen bg-dark-bg text-foreground flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
```

---

## 📄 src/components/layout/Header.tsx

```tsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Heart, User, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Brands', href: '/brands' },
  { label: 'Collections', href: '/collections/new-arrivals' },
  { label: 'Eras', href: '/eras/wwii' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg' : 'bg-transparent'}`}>
      <div className="container-premium">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
              <span className="text-gold text-xs font-bold">HC</span>
            </div>
            <span className="hidden sm:block text-sm font-display font-medium tracking-wide text-foreground group-hover:text-gold transition-colors">
              Heritage<span className="text-gold">·</span>Collectibles
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href}
                className={`nav-link transition-colors hover:text-gold ${location.pathname.startsWith(link.href) ? 'text-gold' : 'text-muted-foreground'}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <button className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <Search className="w-4 h-4" />
              <span className="nav-link text-muted-foreground">Search</span>
            </button>
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Heart className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-gold text-[8px] font-bold flex items-center justify-center text-dark-bg">0</span>
            </button>
            <Link to="/account/wishlist" className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <User className="w-4 h-4" />
              <span className="nav-link text-muted-foreground">Account</span>
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-foreground">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 bg-dark-bg/95 backdrop-blur-xl transition-all duration-400 lg:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ top: '64px' }}>
        <nav className="flex flex-col items-center justify-start gap-0 pt-8">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href}
              className={`w-full text-center py-5 nav-link border-b border-dark-border transition-colors ${location.pathname.startsWith(link.href) ? 'text-gold' : 'text-muted-foreground hover:text-foreground'}`}>
              {link.label}
            </Link>
          ))}
          <Link to="/account/wishlist" className="w-full text-center py-5 nav-link border-b border-dark-border text-muted-foreground hover:text-foreground transition-colors">
            Account
          </Link>
        </nav>
      </div>
    </header>
  )
}
```

---

## 📄 src/components/layout/Footer.tsx

```tsx
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = {
  brands: [
    { label: 'King & Country', href: '/brands/king-and-country' },
    { label: 'Thomas Gunn', href: '/brands/thomas-gunn' },
    { label: 'John Jenkins', href: '/brands/john-jenkins' },
    { label: 'W. Britain', href: '/brands/w-britain' },
    { label: 'First Legion', href: '/brands/first-legion' },
    { label: 'All Brands', href: '/brands' },
  ],
  collections: [
    { label: 'New Acquisitions', href: '/collections/new-arrivals' },
    { label: 'Limited Editions', href: '/collections/limited-editions' },
    { label: 'All Eras', href: '/eras/wwii' },
    { label: 'All Scales', href: '/scales/1-30' },
  ],
  about: [
    { label: 'Our Story', href: '/about/our-story' },
    { label: 'Craftsmanship', href: '/about/craftsmanship' },
    { label: 'Partnerships', href: '/about/partnerships' },
    { label: 'Sustainability', href: '/about/sustainability' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  collectors: [
    { label: "Collector's Guide", href: '/collectors/guide' },
    { label: 'Diorama Inspiration', href: '/collectors/diorama-inspiration' },
    { label: 'Community', href: '/collectors/community' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border pt-16 pb-24 lg:pb-16">
      <div className="container-premium">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
                <span className="text-gold text-xs font-bold">HC</span>
              </div>
              <span className="text-sm font-display font-medium tracking-wide">
                Heritage<span className="text-gold">·</span>Collectibles
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 max-w-xs">
              A curated digital archive of one of the world's most comprehensive private collections of historical miniatures.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-xs">Seoul · London · Hong Kong</span>
            </div>
          </div>

          <div>
            <h4 className="nav-link text-foreground mb-4">Brands</h4>
            <ul className="space-y-2.5">
              {footerLinks.brands.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="nav-link text-foreground mb-4">Collections</h4>
            <ul className="space-y-2.5">
              {footerLinks.collections.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="nav-link text-foreground mt-6 mb-4">Collectors</h4>
            <ul className="space-y-2.5">
              {footerLinks.collectors.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="nav-link text-foreground mb-4">About</h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-xs text-muted-foreground hover:text-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="nav-link text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:info@heritagecollectibles.com" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-gold transition-colors">
                  <Mail className="w-3.5 h-3.5" /> info@heritagecollectibles.com
                </a>
              </li>
              <li>
                <a href="tel:+821012345678" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-gold transition-colors">
                  <Phone className="w-3.5 h-3.5" /> +82 10-1234-5678
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground tracking-wider">
            &copy; {new Date().getFullYear()} Heritage Collectibles. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about/sustainability" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">Sustainability</Link>
            <Link to="/contact" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">Privacy Policy</Link>
            <Link to="/contact" className="text-[10px] text-muted-foreground hover:text-gold transition-colors tracking-wider uppercase">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

---

## 📄 src/components/layout/BottomNav.tsx

```tsx
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Search, Home, Grid3X3 } from 'lucide-react'

const tabs = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Brands', icon: Grid3X3, href: '/brands' },
  { label: 'Search', icon: Search, href: '/catalog' },
  { label: 'Wishlist', icon: Heart, href: '/account/wishlist' },
  { label: 'Account', icon: ShoppingBag, href: '/account/orders' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass border-t border-dark-border">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => (
          <Link key={tab.href} to={tab.href}
            className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-gold transition-colors">
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] tracking-wider uppercase">{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
```

---

## 📄 src/components/ui/button.tsx

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gold text-text-inverse hover:bg-gold-light hover:shadow-[0_0_20px_rgba(201,169,110,0.15)]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-gold-border bg-transparent text-gold hover:bg-gold hover:text-text-inverse hover:border-gold transition-all duration-300",
        secondary: "bg-dark-elevated text-text-primary hover:bg-dark-hover border border-dark-border",
        ghost: "text-text-secondary hover:text-gold hover:bg-dark-hover",
        link: "text-gold underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-sm px-3",
        lg: "h-12 rounded-sm px-8 text-base tracking-wider",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  }
)
Button.displayName = "Button"
export { Button, buttonVariants }
```

---

## 📄 src/components/ui/card.tsx

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(
      "rounded-sm border border-dark-border bg-gradient-to-b from-dark-card to-dark-elevated text-card-foreground shadow-sm transition-all duration-300 hover:border-gold-border hover:shadow-[0_0_20px_rgba(201,169,110,0.05)] hover:-translate-y-0.5",
      className
    )} {...props} />
  )
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
)
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("font-display text-2xl font-normal leading-snug tracking-tight", className)} {...props} />
  )
)
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
)
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
)
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

---

## 📄 src/pages/Home.tsx

```tsx
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Sparkles, Shield, Eye } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg to-dark-card" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

        <div className="container-premium relative z-10 text-center py-32">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-[10px] tracking-[0.2em] uppercase mb-6">
              <Sparkles className="w-3 h-3" />
              Heritage Collectibles — A Private Archive
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-6">
              A Lifetime Collection<br />
              <span className="text-gold-gradient">Assembled Piece by Piece</span>
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              Fifteen years. Every leading manufacturer. One collector's vision. This is a digital archive of one of the most comprehensive private collections of historical miniatures in the world — preserved here for those who understand that history should be held, not only read.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/catalog" className="group inline-flex items-center gap-2 px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-all">
                Explore the Archive <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/about" className="group inline-flex items-center gap-2 px-6 py-3 border border-dark-border text-sm text-muted-foreground rounded-md hover:border-gold/30 hover:text-foreground transition-all">
                Our Story <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BRANDS */}
      <section className="py-20 md:py-28">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight">Featured Brands</h2>
            <Link to="/brands" className="hidden sm:flex items-center gap-1 text-xs text-gold hover:text-gold/80 transition-colors tracking-wider uppercase">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'King & Country', slug: 'king-and-country', desc: 'Pioneers since 1984' },
              { name: 'Thomas Gunn', slug: 'thomas-gunn', desc: 'Premium hand-painted' },
              { name: 'John Jenkins', slug: 'john-jenkins', desc: 'Exquisite limited editions' },
              { name: 'First Legion', slug: 'first-legion', desc: 'Ultra-premium realism' },
              { name: 'W. Britain', slug: 'w-britain', desc: 'Heritage since 1893' },
            ].map((brand) => (
              <Link key={brand.slug} to={`/brands/${brand.slug}`}
                className="group p-5 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all duration-300">
                <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{brand.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{brand.desc}</p>
              </Link>
            ))}
          </div>
          <Link to="/brands" className="sm:hidden flex items-center justify-center gap-1 mt-6 text-xs text-gold hover:text-gold/80 transition-colors tracking-wider uppercase">
            View All Brands <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* ERAS */}
      <section className="py-20 md:py-28 bg-dark-card/50">
        <div className="container-premium">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight">Browse by Era</h2>
            <Link to="/catalog" className="hidden sm:flex items-center gap-1 text-xs text-gold hover:text-gold/80 transition-colors tracking-wider uppercase">
              Full Archive <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { era: 'wwii', label: 'WWII', emoji: '🎖️' },
              { era: 'napoleonic', label: 'Age of Napoleon', emoji: '⚔️' },
              { era: 'ancient-world', label: 'Ancient World', emoji: '🏛️' },
              { era: 'medieval', label: 'Medieval & Crusades', emoji: '🛡️' },
              { era: 'american-civil-war', label: 'American Civil War', emoji: '🔵' },
              { era: 'wwi', label: 'WWI', emoji: '🌹' },
              { era: 'the-real-west', label: 'The Real West', emoji: '🤠' },
              { era: 'vietnam-war', label: 'Vietnam War', emoji: '🌴' },
            ].map((era) => (
              <Link key={era.era} to={`/eras/${era.era}`}
                className="group p-5 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all duration-300">
                <span className="text-2xl block mb-2">{era.emoji}</span>
                <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{era.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 md:py-28">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">More Than a Collection</h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Every figure in this archive represents a commitment to preserving the art of historical miniatures — the craftsmanship, the history, and the story of a collector's journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Eye, title: 'Curated Selection', desc: 'Every piece chosen with a collector\'s eye for quality, rarity, and historical significance.' },
              { icon: Shield, title: 'Provenance Documented', desc: 'Full documentation of origin, series history, and production details for every figure.' },
              { icon: Sparkles, title: 'Museum Quality', desc: 'Hand-painted figures from the world\'s finest workshops, preserved in archival conditions.' },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-lg bg-dark-card border border-dark-border">
                <item.icon className="w-6 h-6 text-gold mb-3" />
                <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-dark-card/50 border-t border-dark-border">
        <div className="container-premium text-center">
          <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-4">For Collectors, By a Collector</h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
            Whether you are a seasoned collector, a historian, or someone discovering the world of historical miniatures for the first time — you are welcome here.
          </p>
          <Link to="/catalog" className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-all">
            Enter the Archive <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
```

---

## 📄 src/pages/Catalog.tsx

```tsx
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
        return item.name.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q) || item.era.toLowerCase().includes(q) || item.subcategory.toLowerCase().includes(q) || item.id.toLowerCase().includes(q)
      }
      return true
    })
  }, [selectedEra, selectedScale, selectedAvail, selectedBrand, searchQuery])

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE)
  const paginatedItems = filteredItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  useEffect(() => { setCurrentPage(1) }, [selectedEra, selectedScale, selectedAvail, selectedBrand, searchQuery])

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">The Archive</h1>
          <p className="text-sm text-muted-foreground">{filteredItems.length} figures catalogued</p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, brand, era, or ID..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" />
          </div>
          <div className="flex flex-wrap gap-3">
            <select value={selectedEra} onChange={(e) => setSelectedEra(e.target.value)}
              className="px-3 py-2.5 text-xs bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 text-foreground">
              {eras.map((era) => <option key={era} value={era}>{era}</option>)}
            </select>
            <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-2.5 text-xs bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 text-foreground">
              {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
            </select>
            <select value={selectedScale} onChange={(e) => setSelectedScale(e.target.value)}
              className="px-3 py-2.5 text-xs bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 text-foreground">
              {scales.map((scale) => <option key={scale} value={scale}>{scale}</option>)}
            </select>
            <select value={selectedAvail} onChange={(e) => setSelectedAvail(e.target.value)}
              className="px-3 py-2.5 text-xs bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 text-foreground">
              {availability.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        {paginatedItems.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {paginatedItems.map((item) => (
                <Link key={item.id} to={`/catalog/${item.id}`}
                  className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
                  <div className="aspect-[4/5] bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center">
                    <div className="text-center p-4">
                      <span className="text-4xl block mb-2">🎖️</span>
                      <span className="sku-mono block">{item.id}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                      <span>{item.brand}</span>
                      <span>·</span>
                      <span>{item.era}</span>
                    </div>
                    <h3 className="text-sm font-medium group-hover:text-gold transition-colors leading-relaxed">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.subcategory}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="price-mono text-gold">${item.price}</span>
                      <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        item.status === 'In Stock' ? 'text-green-400 bg-green-400/10' :
                        item.status === 'Pre-Order' ? 'text-yellow-400 bg-yellow-400/10' :
                        'text-amber-400 bg-amber-400/10'
                      }`}>{item.status}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}
                  className="p-2 rounded-md border border-dark-border text-muted-foreground hover:text-foreground hover:border-gold/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 text-xs rounded-md border transition-all ${
                      page === currentPage ? 'border-gold bg-gold/10 text-gold' : 'border-dark-border text-muted-foreground hover:border-gold/30 hover:text-foreground'
                    }`}>{page}</button>
                ))}
                <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                  className="p-2 rounded-md border border-dark-border text-muted-foreground hover:text-foreground hover:border-gold/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-sm mb-2">No figures match your filters</p>
            <button onClick={() => { setSelectedEra('All'); setSelectedBrand('All'); setSelectedScale('All'); setSelectedAvail('All'); setSearchQuery('') }}
              className="text-xs text-gold hover:underline">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/ProductPage.tsx

```tsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Share2, ChevronLeft, ChevronRight, Shield, Truck, RotateCcw } from 'lucide-react'

export default function ProductPage() {
  const [currentImage, setCurrentImage] = useState(0)
  const images = Array.from({ length: 6 }).map((_, i) => ({ src: `/uploads/product-${i + 1}.jpg`, alt: `Product view ${i + 1}` }))

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-gold transition-colors">WWII</Link>
          <span>/</span>
          <span className="text-foreground">German Grenadier</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] rounded-lg bg-dark-card border border-dark-border overflow-hidden mb-3">
              <div className="w-full h-full bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center">
                <span className="text-muted-foreground text-sm">📷 Product Image</span>
              </div>
              <button className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-foreground hover:text-gold transition-colors">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setCurrentImage(i)}
                  className={`w-16 h-16 rounded-md border overflow-hidden transition-all ${i === currentImage ? 'border-gold ring-1 ring-gold/30' : 'border-dark-border hover:border-muted-foreground/30'}`}>
                  <div className="w-full h-full bg-dark-elevated flex items-center justify-center">
                    <span className="text-muted-foreground text-[8px]">📷</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">King & Country</p>
              <h1 className="text-2xl md:text-3xl font-light tracking-tight mb-2">WWII German Grenadier</h1>
              <p className="text-sm text-muted-foreground mb-4">1/30 Scale · Hand-painted · Limited Edition</p>
              <p className="text-2xl font-semibold text-gold mb-4">$189</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                A masterfully crafted figure from the King & Country WWII range. Every detail — from the folds of the greatcoat to the weathering on the equipment — reflects the workshop's commitment to historical accuracy.
              </p>
            </div>
            <div className="flex flex-col gap-3 mb-8">
              <button className="w-full py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
                Add to Wishlist
              </button>
              <button className="flex items-center justify-center gap-2 w-full py-3 border border-dark-border text-sm text-muted-foreground rounded-md hover:border-gold/30 hover:text-foreground transition-all">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
            <div className="space-y-3 border-t border-dark-border pt-6">
              {[
                { icon: Shield, label: 'Authenticity Guaranteed', desc: 'Certificate of provenance included' },
                { icon: Truck, label: 'Secure Delivery', desc: 'Insured worldwide shipping' },
                { icon: RotateCcw, label: "Collector's Assurance", desc: '30-day satisfaction guarantee' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="w-4 h-4 text-gold mt-0.5" />
                  <div>
                    <p className="text-xs font-medium">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Brands.tsx

```tsx
export default function Brands() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Brands in the Archive</h1>
        <p className="text-sm text-muted-foreground mb-12">
          Every major name in miniature history is represented here — from the pioneering workshops of Hong Kong to the heritage houses of London
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <a key={brand.slug} href={`/brands/${brand.slug}`}
              className="group block p-8 rounded-lg border border-dark-border bg-dark-card hover:border-gold/30 transition-all duration-300">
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
```

---

## 📄 src/pages/BrandPage.tsx

```tsx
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

  const brandSeries = catalogData
    .filter((item) => item.brand === brand.name)
    .reduce<{ era: string; subcategory: string; count: number }[]>((acc, item) => {
      const existing = acc.find((s) => s.subcategory === item.subcategory)
      if (existing) { existing.count++ } else { acc.push({ era: item.era, subcategory: item.subcategory, count: 1 }) }
      return acc
    }, [])

  const seriesEmojis: Record<string, string> = {
    'Napoleon in Egypt': '🇪🇬',
    'Napoleonics — British': '🔴',
    'Strictly Limited Edition': '👑',
  }

  const seriesGradients: Record<string, string> = {
    'Napoleon in Egypt': 'from-amber-900/20 to-dark-elevated',
    'Napoleonics — British': 'from-red-900/20 to-dark-elevated',
    'Strictly Limited Edition': 'from-yellow-900/20 to-dark-elevated',
  }

  const seriesPaths: Record<string, string> = {
    'Napoleon in Egypt': '/brands/king-and-country/napoleon-in-egypt',
    'Napoleonics — British': '/brands/king-and-country/napoleonics-british',
    'Strictly Limited Edition': '/brands/king-and-country/strictly-limited-edition',
  }

  const brandItems = catalogData.filter((item) => item.brand === brand.name)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <span className="text-foreground">{brand.name}</span>
        </div>

        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">{brand.name}</h1>
          <p className="text-sm text-muted-foreground mb-2">{brand.country}</p>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">{brand.description}</p>
        </div>

        {/* Series by Era */}
        {brandSeries.length > 0 && (
          <div className="mb-12">
            <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">Series by Era</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {brandSeries.map((series) => (
                <Link key={series.subcategory} to={seriesPaths[series.subcategory] || '#'}
                  className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
                  <div className={`aspect-[16/9] bg-gradient-to-br ${seriesGradients[series.subcategory] || 'from-dark-elevated to-dark-card'} flex items-center justify-center`}>
                    <span className="text-4xl">{seriesEmojis[series.subcategory] || '📦'}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{series.subcategory}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{series.era} · {series.count} figures</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All figures */}
        <div className="border-t border-dark-border pt-8">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">All Figures ({brandItems.length})</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {brandItems.map((item) => (
              <Link key={item.id} to={`/catalog/${item.id}`}
                className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
                <div className="aspect-[4/5] bg-gradient-to-b from-dark-elevated to-dark-card flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">🎖️</span>
                </div>
                <div className="p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.era}</p>
                  <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">{item.name}</p>
                  <p className="text-xs text-gold mt-1">${item.price}</p>
                </div>
              </Link>
            ))}
          </div>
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
```

---

## 📄 src/pages/CollectionPage.tsx

```tsx
export default function CollectionPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">New Acquisitions</h1>
        <p className="text-sm text-muted-foreground mb-8">Recent additions to the archive</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <a key={i} href={`/catalog/new-${i + 1}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all">
              <div className="aspect-[4/5] bg-dark-elevated flex items-center justify-center">
                <span className="text-muted-foreground text-xs">📷</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">New Acquisition #{i + 1}</p>
                <p className="text-xs text-gold mt-1">$179</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/EraPage.tsx

```tsx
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
  'ancient-world': { title: 'Ancient World', description: 'Rome, Greece, Egypt, and the ancient empires — the dawn of military history in miniature.' },
  medieval: { title: 'Medieval & Crusades', description: 'Knights, crusaders, and medieval armies — the age of chivalry and faith in miniature.' },
  'american-civil-war': { title: 'American Civil War', description: 'Union and Confederate forces in the war that defined America.' },
  wwi: { title: 'WWI', description: 'The Great War in miniature — from the trenches of the Western Front to the deserts of Palestine.' },
  'vietnam-war': { title: 'Vietnam War', description: 'The conflict in Southeast Asia through the lens of historical miniatures.' },
  'the-real-west': { title: 'The Real West', description: 'The American frontier — cowboys, Native Americans, cavalry, and outlaws.' },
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
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-gold transition-colors">Archive</Link>
          <span>/</span>
          <span className="text-foreground">{data.title}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">{data.title}</h1>
        <p className="text-sm text-muted-foreground mb-8 max-w-3xl leading-relaxed">{data.description}</p>

        {data.subcategories && data.subcategories.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-4">Subcategories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.subcategories.map((sub) => (
                <Link key={sub.path} to={sub.path}
                  className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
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

        <div className="border-t border-dark-border pt-8">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-6">Figures in this Era</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Link key={i} to={`/catalog/${era}-${i + 1}`}
                className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all">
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
```

---

## 📄 src/pages/ScalePage.tsx

```tsx
export default function ScalePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">1/30 Scale</h1>
        <p className="text-sm text-muted-foreground mb-8">
          The most celebrated scale in historical miniature collecting — large enough for exceptional detail, compact enough for a comprehensive collection
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <a key={i} href={`/catalog/scale-${i + 1}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all">
              <div className="aspect-[4/5] bg-dark-elevated flex items-center justify-center">
                <span className="text-muted-foreground text-xs">📷</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium truncate group-hover:text-gold transition-colors">1/30 Figure #{i + 1}</p>
                <p className="text-xs text-gold mt-1">$199</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/About.tsx

```tsx
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">About the Collection</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            This is not a store. It is a digital archive — a record of one of the most extensive private collections of historical miniatures assembled anywhere in the world. Gathered over fifteen years, piece by piece, it represents a quiet obsession with craftsmanship, historical accuracy, and the art of the hand-painted figure.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            The collection spans every major manufacturer: from the pioneering workshops of King & Country in Hong Kong to the ultra-premium artisans of First Legion, from the heritage of W. Britain (established 1893) to the limited-edition mastery of Thomas Gunn and John Jenkins Designs. Every piece has been selected with a collector's eye — retired figures, discontinued series, limited editions with documented provenance. The collection includes works from Britains Deetail, Huanhe, AeroArt, Imperial Productions, and others — each a thread in the larger tapestry of miniature history.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            History should not only be read about. It should be held, studied, and passed on. This archive exists for those who understand that a miniature is never just a miniature — it is a fragment of an era, preserved in metal and paint.
          </p>
          <div className="grid grid-cols-3 gap-6 mb-12">
            {[
              { value: '15+', label: 'Years of Collecting' },
              { value: '10+', label: 'World-Class Brands' },
              { value: '100%', label: 'Hand-Painted' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-lg bg-dark-card border border-dark-border">
                <p className="text-2xl md:text-3xl font-light text-gold mb-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 leading-relaxed italic">
            Whether you are a seasoned collector, a historian, or simply someone who values exceptional craftsmanship — you are welcome here. Browse the eras, explore the brands, and discover what fifteen years of dedicated collecting can preserve.
          </p>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Craftsmanship.tsx

```tsx
export default function Craftsmanship() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Craftsmanship</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-12">
            Every figure in this archive began as a sculptor's interpretation of history and was finished by hand — brushstroke by brushstroke — in workshops that have perfected their craft over decades.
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
```

---

## 📄 src/pages/Sustainability.tsx

```tsx
export default function Sustainability() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Preservation</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            A collection of this scale carries a responsibility — to preserve not only the figures themselves but the knowledge and craft they represent.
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
```

---

## 📄 src/pages/Contact.tsx

```tsx
export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Contact</h1>
          <p className="text-sm text-muted-foreground mb-8">
            Whether you have a question about a specific piece, wish to share knowledge about a series, or are interested in the collection — we welcome your message
          </p>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Name</label>
                <input type="text" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1.5">Email</label>
                <input type="email" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Subject</label>
              <input type="text" className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground" placeholder="How can we help?" />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Message</label>
              <textarea rows={5} className="w-full px-3 py-2.5 text-sm bg-dark-card border border-dark-border rounded-md focus:outline-none focus:border-gold/50 transition-colors text-foreground placeholder:text-muted-foreground resize-none" placeholder="Your message..." />
            </div>
            <button type="submit" className="px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Blog.tsx

```tsx
export default function Blog() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Journal</h1>
        <p className="text-sm text-muted-foreground mb-8">Notes from the archive — collecting, craftsmanship, and history</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'How to Start a Collection', category: 'Guide', date: 'Mar 15, 2025' },
            { title: 'Investing in Collectible Miniatures', category: 'Market', date: 'Mar 10, 2025' },
            { title: 'Inside the King & Country Workshop', category: 'Craftsmanship', date: 'Mar 5, 2025' },
            { title: 'Diorama Building for Beginners', category: 'Tutorial', date: 'Feb 28, 2025' },
            { title: 'The History of Toy Soldiers', category: 'Heritage', date: 'Feb 20, 2025' },
            { title: 'Top 10 Limited Editions of 2024', category: 'Collections', date: 'Feb 15, 2025' },
          ].map((post, i) => (
            <article key={i} className="group p-6 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all cursor-pointer">
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider mb-3">
                <span className="text-gold">{post.category}</span>
                <span>·</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-sm font-medium group-hover:text-gold transition-colors">{post.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/CollectorGuide.tsx

```tsx
export default function CollectorGuide() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-4">Collector's Guide</h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            Notes on the art and craft of collecting historical miniatures — from understanding scales to preserving a lifetime collection.
          </p>
          <div className="space-y-4">
            {[
              { title: 'Understanding Scales', desc: '1/30, 1/32, 54mm — what they mean and how they shape a collection.' },
              { title: 'Caring for Your Collection', desc: 'Storage, display, and conservation practices that preserve both beauty and value.' },
              { title: 'Limited Editions & Rarity', desc: "What determines a figure's place in the market and its long-term significance." },
              { title: 'Building Your First Diorama', desc: 'A step-by-step guide to creating scenes that do justice to the figures.' },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-lg bg-dark-card border border-dark-border cursor-pointer hover:border-gold/30 transition-all">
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
```

---

## 📄 src/pages/DioramaInspiration.tsx

```tsx
export default function DioramaInspiration() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Diorama Inspiration</h1>
        <p className="text-sm text-muted-foreground mb-8">Scenes and settings from the collecting community</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-lg bg-dark-card border border-dark-border flex items-center justify-center">
              <span className="text-muted-foreground text-xs">Diorama #{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Community.tsx

```tsx
export default function Community() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Collectors' Circle</h1>
        <p className="text-sm text-muted-foreground mb-8">For those who share a passion for historical miniatures</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-dark-card border border-dark-border">
            <h3 className="text-sm font-semibold mb-2">Forum</h3>
            <p className="text-xs text-muted-foreground">Exchange knowledge, share discoveries, and discuss the art of collecting.</p>
          </div>
          <div className="p-6 rounded-lg bg-dark-card border border-dark-border">
            <h3 className="text-sm font-semibold mb-2">Exhibitions</h3>
            <p className="text-xs text-muted-foreground">Virtual showcases and curated features from the archive.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Wishlist.tsx

```tsx
export default function Wishlist() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">Saved Pieces</h1>
        <p className="text-sm text-muted-foreground mb-8">Figures you have marked for future reference</p>
        <div className="text-center py-16">
          <p className="text-muted-foreground text-sm mb-4">Your saved list is empty</p>
          <a href="/catalog" className="inline-block px-6 py-3 bg-gold text-dark-bg text-sm font-semibold tracking-wider uppercase rounded-md hover:bg-gold-light transition-colors">
            Browse the Archive
          </a>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/Account.tsx

```tsx
export default function Account() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">My Account</h1>
        <p className="text-sm text-muted-foreground mb-8">Manage your profile and saved items</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Saved Pieces', desc: 'Your wishlist and bookmarks' },
            { title: 'Inquiries', desc: 'Past messages and requests' },
            { title: 'Settings', desc: 'Profile and preferences' },
          ].map((item) => (
            <a key={item.title} href={`/account/${item.title.toLowerCase()}`}
              className="p-6 rounded-lg bg-dark-card border border-dark-border hover:border-gold/30 transition-all">
              <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/NotFound.tsx

```tsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="text-muted-foreground">Page not found</p>
        <Link to="/" className="inline-flex rounded-md border border-border px-4 py-2 text-sm font-medium transition hover:bg-accent">
          Return to Archive
        </Link>
      </div>
    </main>
  )
}
```

---

## 📄 src/pages/KingCountryNapoleonEgypt.tsx

```tsx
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
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <Link to="/brands/king-and-country" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <span className="text-foreground">Napoleon in Egypt</span>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🇪🇬</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Napoleon in Egypt</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            The Egyptian Campaign (1798–1801) was Bonaparte's first great military adventure — a blend of Enlightenment ambition, Orientalist fascination, and brutal desert warfare. These King & Country figures capture the exotic clash of French Revolutionary armies against Mamluk cavalry, Ottoman auxiliaries, and the ancient landscape of the Nile.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {figures.map((fig) => (
            <Link key={fig.id} to={`/catalog/${fig.id}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-amber-900/20 to-dark-elevated flex items-center justify-center">
                <span className="text-4xl">🇪🇬</span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium group-hover:text-gold transition-colors leading-relaxed">{fig.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">{fig.scale}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs text-gold font-medium">${fig.price}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    fig.status === 'In Stock' ? 'text-green-400 bg-green-400/10' :
                    fig.status === 'Pre-Order' ? 'text-yellow-400 bg-yellow-400/10' :
                    'text-amber-400 bg-amber-400/10'
                  }`}>{fig.status}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{fig.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/brands/king-and-country" className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold/80 transition-colors">
            ← Back to King & Country
          </Link>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/KingCountryNapoleonicsBritish.tsx

```tsx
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
  { id: 'kc-brit-012', name: 'British Infantryman — Firing from the Hip', brand: 'King & Country', era: 'Napoleonics — British', scale: '1/30', price: 179, status: 'In Stock', description: 'A British soldier firing his Brown Bess from the hip, advancing through the smoke. The aggressive tactics that defined Wellington\'s counter-attacks.' },
]

export default function KingCountryNapoleonicsBritish() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-premium">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <Link to="/brands/king-and-country" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <span className="text-foreground">Napoleonics — British</span>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🔴</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Napoleonics — British</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            The British Army that fought Napoleon was a force of extraordinary discipline and resilience. From the sun-baked plains of Portugal to the muddy fields of Waterloo, Wellington's redcoats stood firm against the finest armies of Europe. These King & Country figures capture the iconic look of the British infantryman — scarlet coats, white pipeclayed crossbelts, and the steady Brown Bess musket that won an empire.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {figures.map((fig) => (
            <Link key={fig.id} to={`/catalog/${fig.id}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
              <div className="aspect-[4/3] bg-gradient-to-br from-red-900/20 to-dark-elevated flex items-center justify-center">
                <span className="text-4xl">🔴</span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium group-hover:text-gold transition-colors leading-relaxed">{fig.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">{fig.scale}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs text-gold font-medium">${fig.price}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">In Stock</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{fig.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/brands/king-and-country" className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold/80 transition-colors">
            ← Back to King & Country
          </Link>
        </div>
      </div>
    </div>
  )
}
```

---

## 📄 src/pages/KingCountryStrictlyLimited.tsx

```tsx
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
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/brands" className="hover:text-gold transition-colors">Brands</Link>
          <span>/</span>
          <Link to="/brands/king-and-country" className="hover:text-gold transition-colors">King & Country</Link>
          <span>/</span>
          <span className="text-foreground">Strictly Limited Edition</span>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">👑</span>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">Strictly Limited Edition</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            The rarest and most exclusive figures from King & Country. Each piece is produced in strictly limited quantities, making them the crown jewels of any serious collection. These are investment-grade miniatures — once sold out, they appreciate on the secondary market.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {figures.map((fig) => (
            <Link key={fig.id} to={`/catalog/${fig.id}`}
              className="group block rounded-lg bg-dark-card border border-dark-border overflow-hidden hover:border-gold/30 transition-all duration-300">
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

        <div className="mt-12 text-center">
          <Link to="/brands/king-and-country" className="inline-flex items-center gap-2 text-xs text-gold hover:text-gold/80 transition-colors">
            ← Back to King & Country
          </Link>
        </div>
      </div>
    </div>
  )
}
```

---

## 📊 Статистика проекта

| Метрика | Значение |
|---|---|
| Всего файлов | 34 |
| Страниц (pages) | 22 |
| Компонентов (components) | 6 |
| Файлов данных | 1 |
| Фигурок в каталоге | 32 |
| Брендов | 10 |
| Эпох | 8 |
| Маршрутов (routes) | 27 |
| Зависимостей | ~40 |
| Стек | React 19 + TypeScript 5 + Vite 7 + Tailwind v4 |
