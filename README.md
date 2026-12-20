# Kahvi Tarjous — Kilohintalaskuri (Coffee €/kg Calculator)

A small, dependency-free JavaScript tool that converts a coffee package's
price and weight into a per-kilo price (€/kg), so offers from different
package sizes (250 g, 400 g, 450 g, 500 g, 1 kg…) can be compared fairly.

Built for [Kahvi Tarjous](https://kahvitarjous.com/) — a Finnish
coffee-offer comparison site that tracks coffee deals from Finnish
retailers and always compares them by €/kg, never by package price alone.

## Why €/kg?

Finnish coffee is sold in many package sizes. A "cheap" 400 g offer can
easily cost more per kilo than a regular-priced 500 g package. Comparing
the kilo price is the only apples-to-apples way to judge a coffee deal.

## Usage

```js
import { kiloPrice, compareOffers } from './kilohintalaskuri.js';

kiloPrice(4.50, 500);        // → 9.00  (€/kg)
kiloPrice(3.99, 400);        // → 9.98  (€/kg)

compareOffers([
  { name: 'Offer A', price: 4.50, grams: 500 },
  { name: 'Offer B', price: 3.99, grams: 400 },
]);
// → sorted cheapest €/kg first
```

Or open `index.html` in a browser for a tiny demo calculator
(Finnish UI: hinta €, paino g → kilohinta €/kg).

## Files

- `kilohintalaskuri.js` — the calculator (ES module, no dependencies)
- `index.html` — standalone demo page (Finnish)

## License

MIT — see [LICENSE](LICENSE).

## GitHub Action

Calculate price per kilo in a workflow:

```yaml
- uses: kahvitarjous/kahvin-kilohintalaskuri@v1.0.0
  id: kilohinta
  with:
    price-eur: '4.50'
    grams: '500'
- run: echo "${{ steps.kilohinta.outputs.eur-per-kg }} EUR/kg"
```

Free web calculator: [kahvitarjous.com/kahvin-kilohinta](https://kahvitarjous.com/kahvin-kilohinta/)
