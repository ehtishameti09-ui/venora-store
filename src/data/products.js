/**
 * Product catalogue
 * -----------------
 * In a real store this data would come from a backend/API. For this frontend
 * project it lives in one plain JavaScript module, so every page imports the
 * same single source of truth.
 *
 * Field reference:
 *  id            unique number, used in the URL (/product/:id)
 *  category      one of the CATEGORY ids in categories.js
 *  gender        'men' | 'women' | 'unisex'
 *  price         current selling price (USD)
 *  originalPrice previous price when on sale, otherwise null
 *  images        base image URLs (size is added at render time — see utils/images.js)
 *  sizes         available sizes ('One Size' means no size choice is needed)
 *  colors        [{ name, hex }]
 *  featured      shown in "Featured" on the home page
 *  isNew         part of the New Arrivals collection
 *  bestSeller    part of the Best Sellers collection
 *  dateAdded     ISO date, used for "Newest Arrivals" sorting
 */
import { unsplash } from '../utils/images'

// Shared size runs
const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const APPAREL_SIZES_EXTENDED = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const MEN_WAIST = ['28', '30', '32', '34', '36']
const WOMEN_WAIST = ['24', '26', '28', '30', '32']
const MEN_SHOES = ['40', '41', '42', '43', '44', '45']
const WOMEN_SHOES = ['36', '37', '38', '39', '40', '41']
const UNISEX_SHOES = ['37', '38', '39', '40', '41', '42', '43', '44']
export const ONE_SIZE = 'One Size'

// Shared colours (name + swatch hex)
const C = {
  white: { name: 'White', hex: '#F7F7F5' },
  black: { name: 'Black', hex: '#1C1C1C' },
  navy: { name: 'Navy', hex: '#1F2A44' },
  charcoal: { name: 'Charcoal', hex: '#3D3D3D' },
  grey: { name: 'Heather Grey', hex: '#A3A3A3' },
  stone: { name: 'Stone', hex: '#D9D2C5' },
  cream: { name: 'Cream', hex: '#EFE8DA' },
  camel: { name: 'Camel', hex: '#B5885A' },
  tan: { name: 'Tan', hex: '#C08A5B' },
  brown: { name: 'Brown', hex: '#5B3A29' },
  olive: { name: 'Olive', hex: '#5E5B3C' },
  rust: { name: 'Rust', hex: '#B05B3B' },
  red: { name: 'Red', hex: '#B3261E' },
  burgundy: { name: 'Burgundy', hex: '#6D1F2C' },
  plum: { name: 'Plum', hex: '#5B1F4A' },
  blush: { name: 'Blush', hex: '#E3BFB2' },
  mustard: { name: 'Mustard', hex: '#D9A520' },
  orange: { name: 'Orange', hex: '#E07B2A' },
  blue: { name: 'Blue', hex: '#3E6FA8' },
  lightBlue: { name: 'Light Blue', hex: '#9DB8D3' },
  indigo: { name: 'Indigo', hex: '#2E3B5E' },
  gold: { name: 'Gold', hex: '#C9A54C' },
  multi: { name: 'Multicolour', hex: 'conic-gradient(#E07B2A, #3E6FA8, #9DB8D3, #B3261E, #E07B2A)' },
}

// Close-up crop presets for the gallery's "detail" shots
const detail = (x, y, zoom = 2) => ({ x, y, zoom })

export const products = [
  // ---------- T-SHIRTS ----------
  {
    id: 1,
    name: 'Essential Oversized T-Shirt',
    category: 'tshirts',
    gender: 'men',
    description:
      'Our signature everyday tee, cut with dropped shoulders and a relaxed, boxy body. Made from 240gsm combed cotton that softens with every wash while holding its shape.',
    price: 39,
    originalPrice: 45,
    images: [
      unsplash('1521572163474-6864f9cf17ab'),
      unsplash('1521572163474-6864f9cf17ab', detail(0.5, 0.3, 2.2)),
      unsplash('1562157873-818bc0726f68'),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.white, C.black, C.navy],
    rating: 4.7,
    reviewCount: 312,
    material: '100% combed cotton, 240gsm jersey',
    fit: 'Oversized fit — size down for a regular fit',
    care: 'Machine wash cold, tumble dry low',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-06-02',
  },
  {
    id: 2,
    name: 'Heavyweight Boxy Tee',
    category: 'tshirts',
    gender: 'unisex',
    description:
      'A structured heavyweight tee with a cropped, boxy silhouette and a subtle chest emblem. Dense cotton jersey gives it a premium drape that keeps its shape all day.',
    price: 45,
    originalPrice: null,
    images: [
      unsplash('1618354691373-d851c5c3a990'),
      unsplash('1618354691373-d851c5c3a990', detail(0.6, 0.4, 2.4)),
      unsplash('1583743814966-8936f5b7be1a'),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.black, C.charcoal],
    rating: 4.6,
    reviewCount: 184,
    material: '100% organic cotton, 280gsm',
    fit: 'Boxy fit, slightly cropped',
    care: 'Machine wash cold inside out',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-08',
  },
  {
    id: 3,
    name: 'Retro Graphic Print Tee',
    category: 'tshirts',
    gender: 'unisex',
    description:
      'A soft, washed tee finished with a bold vintage-inspired screen print. Easy to wear with denim, chinos or under an open overshirt.',
    price: 42,
    originalPrice: 52,
    images: [
      unsplash('1576566588028-4147f3842f27'),
      unsplash('1576566588028-4147f3842f27', detail(0.5, 0.5, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.stone],
    rating: 4.4,
    reviewCount: 96,
    material: '100% cotton with water-based print',
    fit: 'Regular fit',
    care: 'Wash inside out, do not iron print',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-04-18',
  },
  {
    id: 4,
    name: "Women's Relaxed Graphic Tee",
    category: 'tshirts',
    gender: 'women',
    description:
      'A relaxed, slightly cropped tee with a playful hand-drawn graphic. Lightweight and breathable — made to be tucked into high-waist denim.',
    price: 35,
    originalPrice: null,
    images: [
      unsplash('1503342217505-b0a15ec3261c'),
      unsplash('1503342217505-b0a15ec3261c', detail(0.45, 0.45, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.black],
    rating: 4.5,
    reviewCount: 128,
    material: '100% cotton slub jersey',
    fit: 'Relaxed, slightly cropped',
    care: 'Machine wash cold',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-11-21',
  },

  // ---------- SHIRTS ----------
  {
    id: 5,
    name: 'Premium Casual Shirt',
    category: 'shirts',
    gender: 'men',
    description:
      'A soft chambray shirt with a fine micro-print, button-down collar and a slightly relaxed body. Dress it up with tailored trousers or wear it open over a tee.',
    price: 69,
    originalPrice: 85,
    images: [
      unsplash('1596755094514-f87e34085b2c'),
      unsplash('1596755094514-f87e34085b2c', detail(0.5, 0.3, 2.4)),
      unsplash('1602810318383-e386cc2a3ccf'),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.lightBlue, C.white, C.burgundy],
    rating: 4.6,
    reviewCount: 201,
    material: '100% cotton chambray',
    fit: 'Regular fit',
    care: 'Machine wash 30°C, iron on medium',
    featured: true,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-05-10',
  },
  {
    id: 6,
    name: 'Classic Oxford Dress Shirt',
    category: 'shirts',
    gender: 'men',
    description:
      'A crisp, structured Oxford shirt with a spread collar and single-button cuffs. A timeless foundation for the office, weddings and everything in between.',
    price: 75,
    originalPrice: null,
    images: [
      unsplash('1598033129183-c4f50c736f10'),
      unsplash('1598033129183-c4f50c736f10', detail(0.5, 0.3, 2.2)),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.white, C.lightBlue],
    rating: 4.8,
    reviewCount: 167,
    material: '100% cotton Oxford weave',
    fit: 'Slim fit',
    care: 'Machine wash 40°C, iron while damp',
    featured: false,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-03-14',
  },

  // ---------- HOODIES & SWEATSHIRTS ----------
  {
    id: 7,
    name: 'Premium Cotton Hoodie',
    category: 'hoodies',
    gender: 'men',
    description:
      'Brushed-back loopback cotton, a double-layer hood and ribbed cuffs. Our best-selling hoodie is built for cold mornings, long journeys and everything in between.',
    price: 89,
    originalPrice: 110,
    images: [
      unsplash('1556821840-3a63f95609a7'),
      unsplash('1556821840-3a63f95609a7', detail(0.5, 0.35, 2)),
      unsplash('1548126032-079a0fb0099d'),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.grey, C.black, C.red],
    rating: 4.8,
    reviewCount: 420,
    material: '85% cotton, 15% recycled polyester, 400gsm',
    fit: 'Relaxed fit',
    care: 'Machine wash cold, do not tumble dry',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-01-22',
  },
  {
    id: 8,
    name: 'Cropped Fleece Hoodie',
    category: 'hoodies',
    gender: 'women',
    description:
      'A cosy cropped hoodie in plush fleece with an oversized hood and dropped shoulders. Pairs perfectly with our matching joggers or high-waist denim.',
    price: 72,
    originalPrice: null,
    images: [
      unsplash('1515886657613-9f3515b0c78f'),
      unsplash('1515886657613-9f3515b0c78f', detail(0.5, 0.3, 2.2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.mustard, C.cream],
    rating: 4.5,
    reviewCount: 88,
    material: '80% cotton, 20% polyester fleece',
    fit: 'Cropped, relaxed fit',
    care: 'Machine wash cold',
    featured: true,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-01',
  },
  {
    id: 9,
    name: 'Everyday Crewneck Sweatshirt',
    category: 'hoodies',
    gender: 'women',
    description:
      'A clean crewneck sweatshirt with a soft brushed interior and a gently relaxed shape. The kind of piece you reach for every single weekend.',
    price: 65,
    originalPrice: 78,
    images: [
      unsplash('1578587018452-892bacefd3f2'),
      unsplash('1578587018452-892bacefd3f2', detail(0.5, 0.4, 2)),
      unsplash('1620799140408-edc6dcb6d633'),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.orange, C.white],
    rating: 4.6,
    reviewCount: 143,
    material: '100% brushed cotton fleece',
    fit: 'Relaxed fit',
    care: 'Machine wash cold, dry flat',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-02-11',
  },

  // ---------- JACKETS & OUTERWEAR ----------
  {
    id: 10,
    name: 'Classic Denim Jacket',
    category: 'jackets',
    gender: 'men',
    description:
      'A rigid-denim trucker jacket with a corduroy collar, chest flap pockets and copper-tone buttons. It breaks in beautifully and only gets better with age.',
    price: 129,
    originalPrice: 159,
    images: [
      unsplash('1611312449408-fcece27cdbb7'),
      unsplash('1611312449408-fcece27cdbb7', detail(0.5, 0.3, 2.3)),
      unsplash('1473966968600-fa801b869a1a'),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.indigo],
    rating: 4.7,
    reviewCount: 256,
    material: '100% cotton 13oz rigid denim',
    fit: 'Regular fit',
    care: 'Wash rarely, cold and inside out',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-02-27',
  },
  {
    id: 11,
    name: 'Biker Leather Jacket',
    category: 'jackets',
    gender: 'unisex',
    description:
      'An iconic asymmetric biker jacket in supple lamb leather with silver-tone hardware and a quilted lining. A forever piece that adds an edge to any outfit.',
    price: 249,
    originalPrice: null,
    images: [
      unsplash('1551028719-00167b16eac5'),
      unsplash('1551028719-00167b16eac5', detail(0.4, 0.4, 2)),
      unsplash('1520975954732-35dd22299614'),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.black],
    rating: 4.9,
    reviewCount: 178,
    material: '100% lamb leather, polyester lining',
    fit: 'Slim fit',
    care: 'Specialist leather clean only',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-01-09',
  },
  {
    id: 12,
    name: 'Lightweight Bomber Jacket',
    category: 'jackets',
    gender: 'men',
    description:
      'A clean, lightweight bomber in a soft matte nylon with ribbed trims and a two-way zip. The perfect transitional layer for spring and autumn evenings.',
    price: 119,
    originalPrice: null,
    images: [
      unsplash('1591047139829-d91aecb6caea'),
      unsplash('1591047139829-d91aecb6caea', detail(0.5, 0.4, 2)),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.rust, C.black],
    rating: 4.5,
    reviewCount: 74,
    material: 'Recycled nylon shell, cotton lining',
    fit: 'Regular fit',
    care: 'Machine wash cold, gentle cycle',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-11-28',
  },
  {
    id: 13,
    name: 'Utility Field Jacket',
    category: 'jackets',
    gender: 'women',
    description:
      'A relaxed utility jacket in washed cotton twill with four patch pockets and a drawstring waist. Effortless over knitwear or a simple tee.',
    price: 139,
    originalPrice: 165,
    images: [
      unsplash('1544022613-e87ca75a784a'),
      unsplash('1544022613-e87ca75a784a', detail(0.5, 0.55, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.olive],
    rating: 4.6,
    reviewCount: 91,
    material: '100% cotton twill',
    fit: 'Relaxed fit',
    care: 'Machine wash 30°C',
    featured: true,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-05',
  },
  {
    id: 14,
    name: 'Belted Wool Trench Coat',
    category: 'jackets',
    gender: 'women',
    description:
      'A refined wrap coat in a soft wool blend, with notched lapels and a self-tie belt that defines the waist. Elegant over tailoring, relaxed over knitwear.',
    price: 219,
    originalPrice: 260,
    images: [
      unsplash('1539533018447-63fcce2678e3'),
      unsplash('1539533018447-63fcce2678e3', detail(0.5, 0.35, 2)),
      unsplash('1539109136881-3be0616acf4b'),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.camel, C.lightBlue],
    rating: 4.8,
    reviewCount: 132,
    material: '70% wool, 30% polyamide',
    fit: 'Regular fit, mid-calf length',
    care: 'Dry clean only',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-03-30',
  },
  {
    id: 15,
    name: 'Tailored Wool Blazer',
    category: 'jackets',
    gender: 'men',
    description:
      'A sharp single-breasted blazer in a subtle navy windowpane check. Half-canvassed for a natural drape, with a soft shoulder and functional cuff buttons.',
    price: 189,
    originalPrice: null,
    images: [
      unsplash('1592878904946-b3cd8ae243d0'),
      unsplash('1592878904946-b3cd8ae243d0', detail(0.5, 0.4, 2.2)),
      unsplash('1617137968427-85924c800a22'),
    ],
    sizes: APPAREL_SIZES_EXTENDED,
    colors: [C.navy],
    rating: 4.7,
    reviewCount: 88,
    material: '100% wool, viscose lining',
    fit: 'Tailored fit',
    care: 'Dry clean only',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-04-02',
  },

  // ---------- JEANS ----------
  {
    id: 16,
    name: 'Relaxed Fit Jeans',
    category: 'jeans',
    gender: 'men',
    description:
      'A comfortable relaxed-leg jean in deep indigo denim with a touch of stretch. Sits at the natural waist with a straight, roomy leg.',
    price: 79,
    originalPrice: 95,
    images: [
      unsplash('1624378439575-d8705ad7ae80'),
      unsplash('1624378439575-d8705ad7ae80', detail(0.5, 0.25, 2.2)),
      unsplash('1604176354204-9268737828e4'),
    ],
    sizes: MEN_WAIST,
    colors: [C.indigo, C.blue],
    rating: 4.6,
    reviewCount: 305,
    material: '98% cotton, 2% elastane',
    fit: 'Relaxed fit, straight leg',
    care: 'Machine wash cold inside out',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-02-04',
  },
  {
    id: 17,
    name: 'Distressed Straight Jeans',
    category: 'jeans',
    gender: 'women',
    description:
      'High-rise straight-leg jeans in a lived-in wash with knee rips and a raw hem. Vintage attitude with modern comfort.',
    price: 85,
    originalPrice: null,
    images: [
      unsplash('1541099649105-f69ad21f3246'),
      unsplash('1541099649105-f69ad21f3246', detail(0.5, 0.45, 2.2)),
    ],
    sizes: WOMEN_WAIST,
    colors: [C.blue],
    rating: 4.4,
    reviewCount: 162,
    material: '99% cotton, 1% elastane',
    fit: 'High rise, straight leg',
    care: 'Machine wash cold inside out',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-11-15',
  },

  // ---------- TROUSERS ----------
  {
    id: 18,
    name: 'Slim Chino Trousers',
    category: 'trousers',
    gender: 'men',
    description:
      'Smart-casual chinos in a soft stretch cotton twill with a tapered leg. Equally at home with sneakers or loafers.',
    price: 69,
    originalPrice: null,
    images: [
      unsplash('1473966968600-fa801b869a1a'),
      unsplash('1473966968600-fa801b869a1a', detail(0.5, 0.72, 2)),
    ],
    sizes: MEN_WAIST,
    colors: [C.tan, C.navy],
    rating: 4.5,
    reviewCount: 119,
    material: '97% cotton, 3% elastane',
    fit: 'Slim, tapered fit',
    care: 'Machine wash 30°C',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-05-26',
  },
  {
    id: 19,
    name: 'Pleated Wide-Leg Trousers',
    category: 'trousers',
    gender: 'women',
    description:
      'Fluid wide-leg trousers with front pleats and a high, flattering waist. A bold monochrome stripe makes them a statement on their own.',
    price: 95,
    originalPrice: 120,
    images: [
      unsplash('1509631179647-0177331693ae'),
      unsplash('1509631179647-0177331693ae', detail(0.5, 0.7, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.black],
    rating: 4.6,
    reviewCount: 67,
    material: '64% polyester, 34% viscose, 2% elastane',
    fit: 'High rise, wide leg',
    care: 'Machine wash cold, hang dry',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-11',
  },
  {
    id: 20,
    name: 'High-Waist Tailored Joggers',
    category: 'trousers',
    gender: 'women',
    description:
      'Soft tailored joggers with a paperbag waist, patch pockets and cuffed ankles — the comfort of loungewear with the polish of tailoring.',
    price: 75,
    originalPrice: null,
    images: [
      unsplash('1594633312681-425c7b97ccd1'),
      unsplash('1594633312681-425c7b97ccd1', detail(0.5, 0.4, 2.2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.blush],
    rating: 4.3,
    reviewCount: 58,
    material: '70% lyocell, 30% linen',
    fit: 'Relaxed, tapered leg',
    care: 'Machine wash cold',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-06-19',
  },

  // ---------- DRESSES ----------
  {
    id: 21,
    name: "Women's Linen Dress",
    category: 'dresses',
    gender: 'women',
    description:
      'A breezy off-shoulder mini dress in washed linen, with a tiered skirt and elasticated neckline. Made for long summer days and holiday evenings.',
    price: 98,
    originalPrice: 125,
    images: [
      unsplash('1515372039744-b8f02a3ae446'),
      unsplash('1515372039744-b8f02a3ae446', detail(0.5, 0.35, 2.2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.white],
    rating: 4.7,
    reviewCount: 189,
    material: '100% European linen',
    fit: 'Relaxed fit, mini length',
    care: 'Hand wash cold, line dry',
    featured: true,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-14',
  },
  {
    id: 22,
    name: 'Floral Wrap Midi Dress',
    category: 'dresses',
    gender: 'women',
    description:
      'A feminine fit-and-flare dress in a romantic floral print, with a defined waist and full skirt. Effortlessly elegant from day to night.',
    price: 110,
    originalPrice: null,
    images: [
      unsplash('1572804013309-59a88b7e92f1'),
      unsplash('1572804013309-59a88b7e92f1', detail(0.5, 0.45, 2)),
      unsplash('1496747611176-843222e1e57c'),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.red],
    rating: 4.6,
    reviewCount: 144,
    material: '100% viscose crepe',
    fit: 'Fitted waist, midi length',
    care: 'Hand wash cold',
    featured: false,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-04-25',
  },
  {
    id: 23,
    name: 'Flowing Maxi Dress',
    category: 'dresses',
    gender: 'women',
    description:
      'A sweeping halter-neck maxi dress in lightweight chiffon that moves beautifully with every step. Fully lined with a hidden back zip.',
    price: 145,
    originalPrice: 180,
    images: [
      unsplash('1595777457583-95e059d581b8'),
      unsplash('1595777457583-95e059d581b8', detail(0.5, 0.6, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.red],
    rating: 4.8,
    reviewCount: 97,
    material: '100% recycled polyester chiffon',
    fit: 'Fitted bodice, floor length',
    care: 'Hand wash cold, cool iron',
    featured: true,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-05-03',
  },
  {
    id: 24,
    name: 'Off-Shoulder Satin Gown',
    category: 'dresses',
    gender: 'women',
    description:
      'A sculpted off-shoulder gown in heavy satin with a fitted bodice and a fluid column skirt. Designed for evenings worth remembering.',
    price: 189,
    originalPrice: null,
    images: [
      unsplash('1566174053879-31528523f8ae'),
      unsplash('1566174053879-31528523f8ae', detail(0.5, 0.45, 2)),
    ],
    sizes: APPAREL_SIZES,
    colors: [C.plum],
    rating: 4.7,
    reviewCount: 52,
    material: '95% polyester satin, 5% elastane',
    fit: 'Fitted silhouette',
    care: 'Dry clean only',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-11-30',
  },

  // ---------- SHOES ----------
  {
    id: 25,
    name: 'Leather Lace-Up Boots',
    category: 'shoes',
    gender: 'men',
    description:
      'Hand-finished full-grain leather boots with a Goodyear-welted sole, cap toe and speed hooks. Built to be resoled and worn for years.',
    price: 165,
    originalPrice: 195,
    images: [
      unsplash('1608256246200-53e635b5b65f'),
      unsplash('1608256246200-53e635b5b65f', detail(0.5, 0.6, 2.2)),
      unsplash('1479064555552-3ef4979f8908'),
    ],
    sizes: MEN_SHOES,
    colors: [C.brown],
    rating: 4.8,
    reviewCount: 233,
    material: 'Full-grain leather upper, rubber sole',
    fit: 'True to size (EU sizing)',
    care: 'Condition leather regularly',
    featured: true,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-01-30',
  },
  {
    id: 26,
    name: 'Retro Chunky Sneakers',
    category: 'shoes',
    gender: 'unisex',
    description:
      'Layered retro runners with a cushioned chunky sole and colour-blocked suede panels. Statement sneakers that stay comfortable all day.',
    price: 119,
    originalPrice: null,
    images: [
      unsplash('1560769629-975ec94e6a86'),
      unsplash('1560769629-975ec94e6a86', detail(0.5, 0.7, 2)),
    ],
    sizes: UNISEX_SHOES,
    colors: [C.multi],
    rating: 4.4,
    reviewCount: 140,
    material: 'Suede and mesh upper, EVA sole',
    fit: 'True to size (EU sizing)',
    care: 'Spot clean with a damp cloth',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-03',
  },
  {
    id: 27,
    name: 'Classic Leather Derby Shoes',
    category: 'shoes',
    gender: 'men',
    description:
      'Polished cognac derbies with an open lacing system for a comfortable fit. A versatile classic that works with suits and denim alike.',
    price: 139,
    originalPrice: null,
    images: [
      unsplash('1614252235316-8c857d38b5f4'),
      unsplash('1614252235316-8c857d38b5f4', detail(0.6, 0.5, 1.8)),
    ],
    sizes: MEN_SHOES,
    colors: [C.tan],
    rating: 4.6,
    reviewCount: 81,
    material: 'Calf leather upper, leather sole',
    fit: 'True to size (EU sizing)',
    care: 'Polish regularly, use shoe trees',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-03-08',
  },
  {
    id: 28,
    name: 'Floral Stiletto Heels',
    category: 'shoes',
    gender: 'women',
    description:
      'Pointed-toe stilettos covered in a vibrant floral jacquard, with a padded footbed for comfort. The finishing touch for any occasion outfit.',
    price: 129,
    originalPrice: 149,
    images: [
      unsplash('1543163521-1bf539c55dd2'),
      unsplash('1543163521-1bf539c55dd2', detail(0.5, 0.6, 2)),
    ],
    sizes: WOMEN_SHOES,
    colors: [C.blue],
    rating: 4.3,
    reviewCount: 46,
    material: 'Jacquard upper, leather lining',
    fit: '10cm heel, true to size (EU sizing)',
    care: 'Spot clean only',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-06-08',
  },

  // ---------- ACCESSORIES ----------
  {
    id: 29,
    name: 'Woven Leather Handbag',
    category: 'accessories',
    gender: 'women',
    description:
      'A structured handbag that pairs a hand-woven basket body with smooth leather trims and a polished turn-lock closure. Includes a detachable crossbody strap.',
    price: 135,
    originalPrice: null,
    images: [
      unsplash('1590874103328-eac38a683ce7'),
      unsplash('1590874103328-eac38a683ce7', detail(0.5, 0.45, 2)),
    ],
    sizes: [ONE_SIZE],
    colors: [C.tan],
    rating: 4.7,
    reviewCount: 112,
    material: 'Woven rattan with leather trims',
    fit: 'W 26cm × H 20cm × D 12cm',
    care: 'Wipe clean with a dry cloth',
    featured: true,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-05-17',
  },
  {
    id: 30,
    name: 'Structured Top-Handle Bag',
    category: 'accessories',
    gender: 'women',
    description:
      'A polished top-handle bag in glossy leather with silver-tone hardware and a removable shoulder strap. Compact, elegant and surprisingly roomy.',
    price: 159,
    originalPrice: 189,
    images: [
      unsplash('1584917865442-de89df76afd3'),
      unsplash('1584917865442-de89df76afd3', detail(0.5, 0.4, 2)),
    ],
    sizes: [ONE_SIZE],
    colors: [C.red],
    rating: 4.8,
    reviewCount: 64,
    material: 'Patent calf leather, suede lining',
    fit: 'W 24cm × H 18cm × D 11cm',
    care: 'Store in dust bag, avoid water',
    featured: false,
    isNew: true,
    bestSeller: false,
    dateAdded: '2026-12-16',
  },
  {
    id: 31,
    name: 'Minimalist Canvas Backpack',
    category: 'accessories',
    gender: 'unisex',
    description:
      'A clean-lined backpack in water-resistant canvas with a padded 15" laptop sleeve and hidden back pocket. Built for commutes and weekend escapes.',
    price: 89,
    originalPrice: null,
    images: [
      unsplash('1553062407-98eeb64c6a62'),
      unsplash('1553062407-98eeb64c6a62', detail(0.5, 0.45, 2)),
    ],
    sizes: [ONE_SIZE],
    colors: [C.navy],
    rating: 4.6,
    reviewCount: 98,
    material: 'Water-resistant recycled canvas',
    fit: '20L capacity, fits 15" laptop',
    care: 'Spot clean',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-02-19',
  },
  {
    id: 32,
    name: 'Round Metal Sunglasses',
    category: 'accessories',
    gender: 'unisex',
    description:
      'Lightweight round frames in brushed gold metal with tinted green lenses offering full UV400 protection. Comes with a vegan leather case.',
    price: 59,
    originalPrice: 75,
    images: [
      unsplash('1511499767150-a48a237f0083'),
      unsplash('1511499767150-a48a237f0083', detail(0.5, 0.5, 1.8)),
    ],
    sizes: [ONE_SIZE],
    colors: [C.gold],
    rating: 4.5,
    reviewCount: 210,
    material: 'Stainless steel frame, UV400 lenses',
    fit: 'Lens width 49mm',
    care: 'Clean with microfibre cloth',
    featured: false,
    isNew: false,
    bestSeller: true,
    dateAdded: '2026-04-09',
  },
  {
    id: 33,
    name: 'Washed Cotton Cap',
    category: 'accessories',
    gender: 'unisex',
    description:
      'A soft, unstructured six-panel cap in garment-washed cotton twill with an adjustable strap. Pre-faded for a lived-in look.',
    price: 29,
    originalPrice: null,
    images: [
      unsplash('1521369909029-2afed882baee'),
      unsplash('1588850561407-ed78c282e89b'),
    ],
    sizes: [ONE_SIZE],
    colors: [C.charcoal, C.white],
    rating: 4.4,
    reviewCount: 156,
    material: '100% cotton twill',
    fit: 'Adjustable strap',
    care: 'Hand wash cold',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-03-21',
  },
  {
    id: 34,
    name: 'Minimalist White Watch',
    category: 'accessories',
    gender: 'unisex',
    description:
      'A pared-back analogue watch with a matte white case, clean dial and soft silicone strap. Water resistant to 50m.',
    price: 149,
    originalPrice: null,
    images: [
      unsplash('1523275335684-37898b6baf30'),
      unsplash('1523275335684-37898b6baf30', detail(0.4, 0.5, 2)),
    ],
    sizes: [ONE_SIZE],
    colors: [C.white],
    rating: 4.6,
    reviewCount: 73,
    material: 'Aluminium case, silicone strap',
    fit: '38mm case',
    care: 'Water resistant to 5 ATM',
    featured: false,
    isNew: false,
    bestSeller: false,
    dateAdded: '2026-05-29',
  },
]

/** Look up a single product by its id (ids in the URL are strings). */
export function getProductById(id) {
  return products.find((product) => product.id === Number(id))
}

/** Does the customer need to choose a size before adding this product? */
export function requiresSizeSelection(product) {
  return !(product.sizes.length === 1 && product.sizes[0] === ONE_SIZE)
}

/** Products from the same category (falling back to same gender), excluding the current one. */
export function getRelatedProducts(product, limit = 4) {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id)
  const sameGender = products.filter(
    (p) => p.gender === product.gender && p.category !== product.category && p.id !== product.id,
  )
  return [...sameCategory, ...sameGender].slice(0, limit)
}

/** Unique values used to build filter options on the Products page. */
// Letter sizes first (in garment order), then numeric waist/shoe sizes ascending.
export const LETTER_SIZES = APPAREL_SIZES_EXTENDED
export const ALL_SIZES = [...new Set(products.flatMap((product) => product.sizes))]
  .filter((size) => size !== ONE_SIZE)
  .sort((a, b) => {
    const aIsLetter = LETTER_SIZES.includes(a)
    const bIsLetter = LETTER_SIZES.includes(b)
    if (aIsLetter && bIsLetter) return LETTER_SIZES.indexOf(a) - LETTER_SIZES.indexOf(b)
    if (aIsLetter) return -1
    if (bIsLetter) return 1
    return Number(a) - Number(b)
  })

export const ALL_COLORS = Object.values(C).filter((color) =>
  products.some((product) => product.colors.some((c) => c.name === color.name)),
)
