# @keetanetwork/currency-info

[![npm version](https://img.shields.io/npm/v/@keetanetwork/currency-info.svg)](https://www.npmjs.com/package/@keetanetwork/currency-info)

Currency and country data for JavaScript and TypeScript: ISO 4217 currency
codes, numeric codes, names and minor-unit precision; ISO 3166-1 country
codes (alpha-2, alpha-3 and numeric), names, regions and dialing codes; and
SVG flags for every country. Works in Node.js and the browser, with full
TypeScript types. Maintained by Keeta Network and used by the Keeta wallet
and Anchors.

## Features

- **167 currencies** with ISO 4217 alpha code, numeric code, name and
  precision.
- **248 countries** with ISO 3166-1 alpha-2, alpha-3 and numeric codes, name,
  UN region and sub-region, dialing code and currency.
- **Lookups both ways**: from a currency to the countries that use it, and
  from a country to its currency.
- **Typed codes**: `ISOCurrencyCode`, `ISOCountryCode` and
  `LongCountryCode` are string unions, with `is…` and `assert…` guards.
- **Allow lists** to restrict the currencies and countries your app accepts.
- **SVG flags** in a separate entry point, loaded on demand (`getFlagSvg` from
  `@keetanetwork/currency-info/flags`) or as CSS classes (`flags.css`).
- ESM and CommonJS builds, no runtime dependencies, tree-shakable.

## Installation

```bash
npm install @keetanetwork/currency-info
```

## Usage

### Currencies

```ts
import { Currency } from '@keetanetwork/currency-info';

const usd = new Currency('USD');
usd.name;        // 'US Dollar'
usd.isoNumber;   // '840'
usd.precision;   // '2'
usd.country;     // Country[] of the countries that use USD

new Currency('978').code;         // 'EUR' (from the numeric code)
Currency.isCurrencyCode('GBP');   // true
Currency.allCurrencyCodes;        // ['AFN', 'EUR', 'ALL', ...]
```

### Countries

```ts
import { Country } from '@keetanetwork/currency-info';

const canada = new Country('CA');      // also 'CAN' or '124'
canada.name;          // 'Canada'
canada.longCode;      // 'CAN'
canada.dialCode;      // '+1'
canada.region;        // { primary, subRegion, intermediateRegion }
canada.currency.code; // 'CAD'

Country.findByCurrencyCode('EUR');     // every country that uses the euro
```

### Allow lists

```ts
Currency.allowCurrencies(['USD', 'EUR', 'GBP']);
Country.allowCountries(['US', 'GB', 'DE']);

new Currency('JPY');        // throws: not allowed
new Currency('JPY', true);  // skips the allow list

Country.findByCurrencyCode('EUR');  // only Germany: the other euro countries are not allowed
```

### Flags

The flags have their own entry point. The main entry point does not include them.

```ts
import { getFlagSvg } from '@keetanetwork/currency-info/flags';

const svg = await getFlagSvg('FR');           // SVG markup
```

Or with CSS. Each class refers to an SVG file in `dist/flags/`, so the browser downloads only the flags that the page shows:

```ts
import '@keetanetwork/currency-info/flags.css';
```

```html
<span class="flag flag-FR"></span>
```

## Related packages

- [`@keetanetwork/keetanet-client`](https://www.npmjs.com/package/@keetanetwork/keetanet-client): the KeetaNet SDK for Keeta Network
- [`@keetanetwork/anchor`](https://www.npmjs.com/package/@keetanetwork/anchor): the Keeta Network Anchor SDK (FX, asset movement, KYC)

## Development

```bash
make            # build into dist/ (generates the flag index first)
make do-lint    # type check and lint
make do-npm-pack
```

A new version is published by the `publish-and-release` workflow when the
version in `package.json` changes on `main`.

## License

ISC. The flag SVGs come from
[hampusborgos/country-flags](https://github.com/hampusborgos/country-flags)
(public domain).
