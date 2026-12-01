/**
 * Kilohintalaskuri — coffee price-per-kilo calculator.
 * Converts a package price + weight into €/kg so different
 * package sizes can be compared fairly.
 *
 * Built for Kahvi Tarjous (https://kahvitarjous.com/).
 * MIT License.
 */

/**
 * Price per kilo in euros.
 * @param {number} priceEur  package price in euros (e.g. 4.50)
 * @param {number} grams     package weight in grams (e.g. 500)
 * @returns {number} €/kg rounded to 2 decimals
 */
export function kiloPrice(priceEur, grams) {
  if (!(priceEur >= 0) || !(grams > 0)) {
    throw new Error('priceEur must be >= 0 and grams must be > 0');
  }
  return Math.round((priceEur / grams) * 1000 * 100) / 100;
}

/**
 * Sort offers cheapest €/kg first and attach the kilo price.
 * @param {{name: string, price: number, grams: number}[]} offers
 * @returns {{name: string, price: number, grams: number, eurPerKg: number}[]}
 */
export function compareOffers(offers) {
  return offers
    .map((o) => ({ ...o, eurPerKg: kiloPrice(o.price, o.grams) }))
    .sort((a, b) => a.eurPerKg - b.eurPerKg);
}
