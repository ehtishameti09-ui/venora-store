/**
 * Category data
 * -------------
 * PRODUCT_CATEGORIES are the product types used by the Products page filters.
 * SHOP_CATEGORIES are the large visual cards on the Home and Categories pages;
 * each one links to /products with the matching filter already applied
 * (filters are stored in the URL query string — see pages/Products.jsx).
 */
import { unsplash } from '../utils/images'

export const PRODUCT_CATEGORIES = [
  { id: 'tshirts', label: 'T-Shirts' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'hoodies', label: 'Hoodies & Sweatshirts' },
  { id: 'jackets', label: 'Jackets & Coats' },
  { id: 'jeans', label: 'Jeans' },
  { id: 'trousers', label: 'Trousers' },
  { id: 'dresses', label: 'Dresses' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'accessories', label: 'Accessories' },
]

export function getCategoryLabel(categoryId) {
  return PRODUCT_CATEGORIES.find((category) => category.id === categoryId)?.label ?? categoryId
}

export const GENDERS = [
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'unisex', label: 'Unisex' },
]

export const SHOP_CATEGORIES = [
  {
    id: 'men',
    title: "Men's Fashion",
    shortTitle: "Men's Clothing",
    description: 'Sharp tailoring, elevated basics and outerwear built to last.',
    image: unsplash('1516826957135-700dedea698c'),
    imageAlt: 'Man in a soft pink sweatshirt and light ripped jeans leaning against a wall',
    link: '/products?gender=men',
  },
  {
    id: 'women',
    title: "Women's Fashion",
    shortTitle: "Women's Clothing",
    description: 'Fluid dresses, relaxed denim and refined layers for every day.',
    image: unsplash('1485968579580-b6d095142e6e'),
    imageAlt: 'Woman in a dark checked blazer walking down a city street',
    link: '/products?gender=women',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    shortTitle: 'Accessories',
    description: 'Bags, eyewear, caps and watches to finish every look.',
    image: unsplash('1590874103328-eac38a683ce7'),
    imageAlt: 'Woven tan leather handbag on display',
    link: '/products?category=accessories',
  },
  {
    id: 'footwear',
    title: 'Footwear',
    shortTitle: 'Shoes',
    description: 'From hand-finished leather boots to statement sneakers.',
    image: unsplash('1608256246200-53e635b5b65f'),
    imageAlt: 'Pair of dark brown leather lace-up boots',
    link: '/products?category=shoes',
  },
  {
    id: 'new',
    title: 'New Arrivals',
    shortTitle: 'New Arrivals',
    description: 'The latest pieces, freshly landed for the new season.',
    image: unsplash('1558769132-cb1aea458c5e'),
    imageAlt: 'Neutral-toned knitwear and coats hanging on a minimal clothing rail',
    link: '/products?collection=new&sort=newest',
  },
  {
    id: 'bestsellers',
    title: 'Best Sellers',
    shortTitle: 'Best Sellers',
    description: 'The pieces our customers reach for again and again.',
    image: unsplash('1445205170230-053b83016050'),
    imageAlt: 'Racks of warm-toned clothing in a softly lit boutique',
    link: '/products?collection=bestsellers',
  },
]

/** The four cards shown in "Shop by Category" on the home page. */
export const HOME_CATEGORIES = SHOP_CATEGORIES.filter((category) =>
  ['men', 'women', 'accessories', 'footwear'].includes(category.id),
)
