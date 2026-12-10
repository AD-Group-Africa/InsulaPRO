/**
 * INSULAPRO prototype — sample catalogue data.
 * ALL prices, specifications, stock notes and densities below are ILLUSTRATIVE
 * SAMPLE CONTENT for demonstration. They are not confirmed client prices,
 * inventory or technical data. Replace with verified supplier data before launch.
 */

export const SITE = {
  name: 'INSULAPRO',
  tagline: 'Insulation materials, Nairobi — Kenya',
  phoneDisplay: '+254 700 000 000',
  phoneHref: 'tel:+254700000000',
  // Configurable placeholder WhatsApp number — replace with the client's real number.
  whatsapp: '254700000000',
  email: 'enquiries@insulapro.example.co.ke',
  location: 'Industrial Area, Nairobi, Kenya (placeholder)',
  hours: 'Mon–Fri 8:00–17:00 · Sat 8:30–13:00 (placeholder)',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

export interface Category {
  slug: string
  name: string
  short: string
  description: string
  image: string
}

export interface Product {
  slug: string
  name: string
  category: string // category slug
  unit: string
  samplePriceKES: number | null
  priceNote: string
  thickness: string
  density: string
  size: string
  finish: string
  uses: string[]
  description: string
  featured?: boolean
  image: string
  tempNote: string
}

export const CATEGORIES: Category[] = [
  { slug: 'rockwool', name: 'Rockwool / Mineral Wool', short: 'Rockwool', description: 'Non-combustible mineral wool rolls, blankets and boards for roofs, walls, partitions and high-temperature pipework. Sample specs shown — to be confirmed.', image: '/images/rockwool.jpg' },
  { slug: 'fiberglass', name: 'Fibreglass Insulation', short: 'Fibreglass', description: 'Glass wool rolls and blankets, foil-faced and plain, for acoustic and thermal treatment of buildings. Sample specs shown — to be confirmed.', image: '/images/fiberglass.jpg' },
  { slug: 'ceramic-fibre', name: 'Ceramic Fibre', short: 'Ceramic Fibre', description: 'High-temperature ceramic fibre blankets, cloths and boards for furnaces, kilns and industrial equipment. Sample specs shown — to be confirmed.', image: '/images/ceramic-fibre.jpg' },
  { slug: 'polyurethane', name: 'Polyurethane Insulation', short: 'Polyurethane', description: 'Rigid foam panels and spray systems for cold rooms, roofs and cladding panels. Sample specs shown — to be confirmed.', image: '/images/rubber-pipe.jpg' },
  { slug: 'polystyrene', name: 'Polystyrene Insulation', short: 'Polystyrene', description: 'EPS boards and sandwich panels for lightweight walls, roofs and cold storage. Sample specs shown — to be confirmed.', image: '/images/polystyrene.jpg' },
  { slug: 'polyethylene', name: 'Polyethylene & Rubber Foam', short: 'PE / Rubber Foam', description: 'Closed-cell foam sheets and pipe insulation for condensation control on hot and cold pipes. Sample specs shown — to be confirmed.', image: '/images/rubber-pipe.jpg' },
  { slug: 'reflective-foil', name: 'Reflective Foil Insulation', short: 'Reflective Foil', description: 'Foil-faced foam cores that reflect radiant heat under metal roofs. Sample specs shown — to be confirmed.', image: '/images/reflective-foil.jpg' },
  { slug: 'roofing', name: 'Roofing Insulation', short: 'Roofing', description: 'Roof sheets, underlay rolls and sandwich roof panels for pitched and flat roofs. Sample specs shown — to be confirmed.', image: '/images/reflective-foil.jpg' },
  { slug: 'refractory', name: 'Refractory Materials', short: 'Refractory', description: 'Heat-resistant boards, blankets and lining materials for furnaces and process plant. Sample specs shown — to be confirmed.', image: '/images/ceramic-fibre.jpg' },
]

export const PRODUCTS: Product[] = [
  { slug: 'rockwool-blanket-100mm', name: 'Rockwool Blanket 100mm with Wire Mesh', category: 'rockwool', unit: 'roll', samplePriceKES: 14500, priceNote: 'Sample price only — not an offer', thickness: '100 mm', density: '100 kg/m³', size: '3 m × 1 m (sample)', finish: 'Wire-mesh faced', uses: ['Industrial pipe insulation', 'Boiler cladding', 'Acoustic enclosures'], description: 'Rigid mineral wool blanket for high-temperature pipework and equipment cladding. Sample specification for prototype demonstration.', featured: true, image: '/images/rockwool.jpg', tempNote: 'Sample rating — confirm service temperature with supplier.' },
  { slug: 'rockwool-blanket-75mm', name: 'Rockwool Blanket 75mm Thermal Roll', category: 'rockwool', unit: 'roll', samplePriceKES: 13500, priceNote: 'Sample price only — not an offer', thickness: '75 mm', density: '80 kg/m³ (sample)', size: '3 m × 1 m (sample)', finish: 'Plain', uses: ['Roofs', 'Walls', 'Soundproofing'], description: 'Mineral wool roll for thermal and acoustic treatment of roofs and partitions. Sample data.', featured: true, image: '/images/rockwool.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'rockwool-board-50mm', name: 'Rockwool Board 50mm High Density', category: 'rockwool', unit: 'pack', samplePriceKES: 9800, priceNote: 'Sample price only — not an offer', thickness: '50 mm', density: '120 kg/m³ (sample)', size: '1.2 m × 0.6 m boards (sample)', finish: 'Plain board', uses: ['Partition walls', 'Ceilings', 'Fire-rated construction'], description: 'High-density mineral wool board for partitions and ceilings. Sample data.', image: '/images/rockwool.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'fiberglass-roll-100mm', name: 'Fibreglass Wool Roll 100mm', category: 'fiberglass', unit: 'roll', samplePriceKES: 14200, priceNote: 'Sample price only — not an offer', thickness: '100 mm', density: '48 kg/m³ (sample)', size: '10 m × 1.2 m (sample)', finish: 'Plain', uses: ['Roof ceilings', 'Acoustic treatment', 'Stud walls'], description: 'Glass wool insulation roll for ceilings and acoustic applications. Sample data.', featured: true, image: '/images/fiberglass.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'fiberglass-roll-foil-50mm', name: 'Fibreglass Roll with Foil Facing 50mm', category: 'fiberglass', unit: 'roll', samplePriceKES: 10500, priceNote: 'Sample price only — not an offer', thickness: '50 mm', density: '24 kg/m³ (sample)', size: '12 m × 1.2 m (sample)', finish: 'Foil (FSK) faced', uses: ['Roofs', 'Duct insulation', 'Metal buildings'], description: 'Foil-faced glass wool roll combining insulation with a vapour-resistant facing. Sample data.', featured: true, image: '/images/fiberglass.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'fiberglass-blanket-50mm', name: 'Fibreglass Soundproofing Blanket 50mm', category: 'fiberglass', unit: 'roll', samplePriceKES: 9500, priceNote: 'Sample price only — not an offer', thickness: '50 mm', density: '24 kg/m³ (sample)', size: '12 m × 1.2 m (sample)', finish: 'Plain', uses: ['Studios', 'Partitions', 'Offices'], description: 'Acoustic glass wool blanket for sound absorption in partitions and studios. Sample data.', image: '/images/fiberglass.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'ceramic-fibre-blanket', name: 'Ceramic Fibre Blanket 25mm', category: 'ceramic-fibre', unit: 'roll', samplePriceKES: 11800, priceNote: 'Sample price only — not an offer', thickness: '25 mm', density: '128 kg/m³ (sample)', size: 'Roll — size to confirm', finish: 'Plain blanket', uses: ['Furnace lining', 'Kilns', 'Expansion joints'], description: 'High-temperature ceramic fibre blanket for furnace and kiln lining. Sample data — handle per supplier safety guidance.', featured: true, image: '/images/ceramic-fibre.jpg', tempNote: 'High-temperature material — confirm classification temperature and safety data with supplier.' },
  { slug: 'ceramic-fibre-cloth-foil', name: 'Ceramic Fibre Cloth 3mm with Foil', category: 'ceramic-fibre', unit: 'm²', samplePriceKES: 6500, priceNote: 'Sample price per m² only — not an offer', thickness: '3 mm', density: '— (sample)', size: 'Per square metre (sample)', finish: 'Single-side foil', uses: ['Welding blankets', 'Heat shields', 'Gaskets'], description: 'Woven ceramic fibre cloth with foil facing for heat shielding. Sample data.', image: '/images/ceramic-fibre.jpg', tempNote: 'Confirm temperature limits and safety data with supplier.' },
  { slug: 'ceramic-board', name: 'Ceramic Fibre Board', category: 'ceramic-fibre', unit: 'sheet', samplePriceKES: 8600, priceNote: 'Sample price only — not an offer', thickness: '25 mm (sample)', density: '320 kg/m³ (sample)', size: 'Sheet — size to confirm', finish: 'Rigid board', uses: ['Furnace doors', 'Backup lining', 'Kiln furniture'], description: 'Rigid ceramic fibre board for machined high-temperature parts. Sample data.', image: '/images/ceramic-fibre.jpg', tempNote: 'Confirm with supplier.' },
  { slug: 'pu-panel-50mm', name: 'Polyurethane Sandwich Panel 50mm', category: 'polyurethane', unit: 'panel', samplePriceKES: 5200, priceNote: 'Sample price only — not an offer', thickness: '50 mm', density: '40 kg/m³ (sample)', size: 'Panel — size to confirm', finish: 'Steel-faced panel', uses: ['Cold rooms', 'Cladding', 'Roofs'], description: 'Insulated sandwich panel for cold storage and building cladding. Sample data.', image: '/images/industrial-pipes.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'pu-spray-system', name: 'Spray Polyurethane Foam System', category: 'polyurethane', unit: 'job', samplePriceKES: null, priceNote: 'Price on application — sample listing', thickness: 'As specified', density: 'Sample — to confirm', size: 'Applied on site', finish: 'Spray-applied foam', uses: ['Roofs', 'Cold stores', 'Tank insulation'], description: 'Site-applied spray foam insulation. Quotation required per job. Sample listing.', image: '/images/industrial-pipes.jpg', tempNote: 'Confirm system, thickness and applicator requirements.' },
  { slug: 'eps-board-50mm', name: 'EPS Polystyrene Board 50mm', category: 'polystyrene', unit: 'sheet', samplePriceKES: 2100, priceNote: 'Sample price only — not an offer', thickness: '50 mm', density: '15 kg/m³ (sample)', size: '2.44 m × 1.22 m (sample)', finish: 'Plain board', uses: ['Walls', 'Roof screeds', 'Packaging'], description: 'Expanded polystyrene board for lightweight insulation. Sample data.', featured: true, image: '/images/polystyrene.jpg', tempNote: 'Combustible — use only where regulations and design allow.' },
  { slug: 'eps-sandwich-panel', name: 'EPS Sandwich Panel', category: 'polystyrene', unit: 'panel', samplePriceKES: 4500, priceNote: 'Sample price range only — not an offer', thickness: '50–100 mm (sample)', density: 'Sample — to confirm', size: 'Various (sample)', finish: 'Steel-faced panel', uses: ['Partition walls', 'Site offices', 'Warehouses'], description: 'Lightweight sandwich panel for partitions and temporary structures. Sample data.', image: '/images/polystyrene.jpg', tempNote: 'Confirm fire performance and approvals with supplier.' },
  { slug: 'pe-foam-sheet-10mm', name: 'Polyethylene Foam Sheet 10mm', category: 'polyethylene', unit: 'roll', samplePriceKES: 3200, priceNote: 'Sample price only — not an offer', thickness: '10 mm', density: 'Sample — to confirm', size: 'Roll — size to confirm', finish: 'Plain foam', uses: ['Pipe insulation', 'Underlay', 'Packaging'], description: 'Closed-cell PE foam sheet for pipework and underlay applications. Sample data.', image: '/images/rubber-pipe.jpg', tempNote: 'Confirm temperature range with supplier.' },
  { slug: 'rubber-pipe-insulation', name: 'Rubber Pipe Insulation (Elastomeric)', category: 'polyethylene', unit: 'length', samplePriceKES: 850, priceNote: 'Sample price only — not an offer', thickness: 'Various (sample)', density: 'Sample — to confirm', size: 'Tube lengths — to confirm', finish: 'Closed-cell rubber', uses: ['Cold water pipes', 'HVAC lines', 'Condensation control'], description: 'Flexible elastomeric insulation for conditioned pipework. Sample data.', featured: true, image: '/images/rubber-pipe.jpg', tempNote: 'Confirm wall thickness per pipe size.' },
  { slug: 'foil-pe-roof-10mm', name: 'Reflective Foil Roof Insulation 10mm', category: 'reflective-foil', unit: 'm²', samplePriceKES: 600, priceNote: 'Sample price per m² only — not an offer', thickness: '10 mm', density: 'PE foam core (sample)', size: 'Per square metre (sample)', finish: 'Double-sided foil', uses: ['Metal roofs', 'Warehouses', 'Homes'], description: 'Double-sided reflective foil with foam core for radiant heat control under roofs. Sample data.', featured: true, image: '/images/reflective-foil.jpg', tempNote: 'Reflective performance depends on air gaps — confirm installation guidance.' },
  { slug: 'foil-pe-roof-5mm', name: 'Reflective Foil Roof Insulation 5mm', category: 'reflective-foil', unit: 'm²', samplePriceKES: 200, priceNote: 'Sample price per m² only — not an offer', thickness: '5 mm', density: 'PE foam core (sample)', size: 'Per square metre (sample)', finish: 'Double-sided foil', uses: ['Metal roofs', 'Agricultural buildings', 'Rain-noise reduction'], description: 'Lightweight foil-faced foam for metal roof systems. Sample data.', image: '/images/reflective-foil.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'roof-sheet-20mm', name: 'Foil-Faced Roof Insulation Sheet 20mm', category: 'roofing', unit: 'm²', samplePriceKES: 950, priceNote: 'Sample price per m² only — not an offer', thickness: '20 mm', density: 'Sample — to confirm', size: 'Per square metre (sample)', finish: 'Foil-faced sheet', uses: ['Pitched roofs', 'Flat roofs', 'Warehouses'], description: 'Foil-faced roof insulation sheet for pitched and flat roof systems. Sample data.', image: '/images/reflective-foil.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'eps-roof-panel-75mm', name: 'EPS Sandwich Roof Panel 75mm', category: 'roofing', unit: 'panel', samplePriceKES: 14700, priceNote: 'Sample price only — not an offer', thickness: '75 mm', density: 'Sample — to confirm', size: '0.95 m × 3 m (sample)', finish: 'Box-profile steel sheet', uses: ['Roofing', 'Warehouses', 'Workshops'], description: 'Insulated roof panel with profiled steel facing. Sample data.', image: '/images/polystyrene.jpg', tempNote: 'Confirm fixings and fire performance with supplier.' },
  { slug: 'flat-roof-sheet-25mm', name: 'Flat Roof Insulation Sheet 25mm', category: 'roofing', unit: 'sheet', samplePriceKES: 5300, priceNote: 'Sample price only — not an offer', thickness: '25 mm', density: 'Sample — to confirm', size: '2 m × 1.9 m (sample)', finish: 'Heavy-duty sheet', uses: ['Flat roofs', 'Decks'], description: 'Heavy-duty sheet for flat roof insulation. Sample data.', image: '/images/wall-install.jpg', tempNote: 'Sample data — confirm with supplier.' },
  { slug: 'calcium-silicate-board', name: 'Calcium Silicate Board', category: 'refractory', unit: 'sheet', samplePriceKES: 7400, priceNote: 'Sample price only — not an offer', thickness: 'Various (sample)', density: 'Sample — to confirm', size: 'Sheet — size to confirm', finish: 'Rigid board', uses: ['Furnace lining', 'Backup insulation', 'Fire protection'], description: 'Rigid refractory board for high-temperature lining and backup insulation. Sample data.', image: '/images/ceramic-fibre.jpg', tempNote: 'Confirm classification temperature with supplier.' },
  { slug: 'refractory-blanket-heavy', name: 'Heavy-Duty Refractory Blanket', category: 'refractory', unit: 'roll', samplePriceKES: 15900, priceNote: 'Sample price only — not an offer', thickness: '50 mm (sample)', density: '128 kg/m³ (sample)', size: 'Roll — size to confirm', finish: 'Plain blanket', uses: ['Industrial furnaces', 'Boilers', 'Process plant'], description: 'Heavy-duty high-temperature blanket for industrial plant. Sample data.', image: '/images/industrial-pipes.jpg', tempNote: 'Confirm with supplier.' },
]

export const APPLICATIONS = [
  { title: 'Roofing & ceilings', text: 'Cut heat gain under metal and tiled roofs. Foil-faced sheets, glass wool and mineral wool for homes, warehouses and farm buildings.', image: '/images/reflective-foil.jpg' },
  { title: 'Industrial pipework & plant', text: 'High-temperature blankets and boards for boilers, ducts and process pipes in factories and energy plants.', image: '/images/industrial-pipes.jpg' },
  { title: 'Cold rooms & cold chain', text: 'Rigid foam panels and elastomeric pipe insulation to hold temperature and stop condensation.', image: '/images/rubber-pipe.jpg' },
  { title: 'Acoustic treatment', text: 'Mineral wool and glass wool for studios, offices, partitions and plant rooms where noise control matters.', image: '/images/fiberglass.jpg' },
  { title: 'Walls & partitions', text: 'Boards and rolls for drywall partitions, cavity walls and lightweight building systems.', image: '/images/wall-install.jpg' },
  { title: 'Furnaces, kilns & refractory', text: 'Ceramic fibre and calcium silicate materials that withstand sustained process heat.', image: '/images/ceramic-fibre.jpg' },
]

export const categoryBySlug = (slug: string) => CATEGORIES.find(c => c.slug === slug)
export const productBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug)
export const productsIn = (slug: string) => PRODUCTS.filter(p => p.category === slug)
export const fmtKES = (n: number) => 'KES ' + n.toLocaleString('en-KE')
