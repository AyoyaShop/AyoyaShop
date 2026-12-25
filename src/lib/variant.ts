import type { ALL_PRODUCTS } from '../data';

export interface Variant {
  label: string;
  price: number;
  weightGrams: number;
}

// Every size a product is sold in; the first is the one shown when the page opens.
export function variantsOf(product: (typeof ALL_PRODUCTS)[number]): Variant[] {
  return [{ label: product.priceUnit, price: product.price, weightGrams: product.weightGrams }, ...product.priceOptions];
}

// "Combo 2 bịch (30 túi)" -> "combo-2-bich-30-tui", used as ?loai= so a link can open a product on one size.
export function variantSlug(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
