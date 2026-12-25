import { ALL_PRODUCTS, ORDER_BOX_GRAMS, SHIPPING_ZONES } from '../data';
import { PROMO_CODES, PROMO_DISCOUNT_RATE, PROMO_MAX_DISCOUNT, PROMO_MIN_ORDER } from './promo';
import { variantsOf } from './variant';

// Published as /gia.json at build time. The order sheet's script reads it to recalculate each order,
// because the amounts it receives come from the customer's browser and can be altered.
export function priceList() {
  return {
    products: ALL_PRODUCTS.map(product => ({
      title: product.title,
      boxGrams: ORDER_BOX_GRAMS[product.id] ?? 0,
      variants: variantsOf(product).map((v, _i, all) => ({ label: all.length > 1 ? v.label : '', price: v.price, grams: v.weightGrams }))
    })),
    zones: SHIPPING_ZONES,
    promo: { codes: Object.keys(PROMO_CODES), over: PROMO_MIN_ORDER, rate: PROMO_DISCOUNT_RATE, max: PROMO_MAX_DISCOUNT }
  };
}
