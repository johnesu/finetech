import { Currency } from '../types/common.types';

export interface CountryInfo {
  code: string;
  name: string;
  currency: Currency;
  currencyCode: string;
  phoneCode: string;
  flag: string;
  requiredKycLevel: number;
  isSupported: boolean;
}

export const SUPPORTED_COUNTRIES: CountryInfo[] = [
  {
    code: 'US',
    name: 'United States',
    currency: Currency.USD,
    currencyCode: 'USD',
    phoneCode: '+1',
    flag: '🇺🇸',
    requiredKycLevel: 1,
    isSupported: true,
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    currency: Currency.GBP,
    currencyCode: 'GBP',
    phoneCode: '+44',
    flag: '🇬🇧',
    requiredKycLevel: 1,
    isSupported: true,
  },
  {
    code: 'DE',
    name: 'Germany',
    currency: Currency.EUR,
    currencyCode: 'EUR',
    phoneCode: '+49',
    flag: '🇩🇪',
    requiredKycLevel: 2,
    isSupported: true,
  },
  {
    code: 'FR',
    name: 'France',
    currency: Currency.EUR,
    currencyCode: 'EUR',
    phoneCode: '+33',
    flag: '🇫🇷',
    requiredKycLevel: 2,
    isSupported: true,
  },
  {
    code: 'NG',
    name: 'Nigeria',
    currency: Currency.NGN,
    currencyCode: 'NGN',
    phoneCode: '+234',
    flag: '🇳🇬',
    requiredKycLevel: 2,
    isSupported: true,
  },
  {
    code: 'KE',
    name: 'Kenya',
    currency: Currency.KES,
    currencyCode: 'KES',
    phoneCode: '+254',
    flag: '🇰🇪',
    requiredKycLevel: 1,
    isSupported: true,
  },
  {
    code: 'ZA',
    name: 'South Africa',
    currency: Currency.ZAR,
    currencyCode: 'ZAR',
    phoneCode: '+27',
    flag: '🇿🇦',
    requiredKycLevel: 1,
    isSupported: true,
  },
  {
    code: 'GH',
    name: 'Ghana',
    currency: Currency.GHS,
    currencyCode: 'GHS',
    phoneCode: '+233',
    flag: '🇬🇭',
    requiredKycLevel: 2,
    isSupported: true,
  },
  {
    code: 'CI',
    name: "Côte d'Ivoire",
    currency: Currency.XOF,
    currencyCode: 'XOF',
    phoneCode: '+225',
    flag: '🇨🇮',
    requiredKycLevel: 2,
    isSupported: true,
  },
];

export function getCountryByCode(code: string): CountryInfo | undefined {
  return SUPPORTED_COUNTRIES.find((c) => c.code === code);
}

export function getCountriesByCurrency(currency: Currency): CountryInfo[] {
  return SUPPORTED_COUNTRIES.filter((c) => c.currency === currency);
}

export function getCurrenciesByCountryCode(code: string): Currency[] {
  const country = getCountryByCode(code);
  return country ? [country.currency] : [];
}

export const COUNTRY_CURRENCY_MAP: Record<string, Currency> = {
  US: Currency.USD,
  GB: Currency.GBP,
  DE: Currency.EUR,
  FR: Currency.EUR,
  NG: Currency.NGN,
  KE: Currency.KES,
  ZA: Currency.ZAR,
  GH: Currency.GHS,
  CI: Currency.XOF,
};

export const CURRENCY_COUNTRY_MAP: Record<Currency, CountryInfo[]> = SUPPORTED_COUNTRIES.reduce(
  (acc, country) => {
    const existing = acc[country.currency] ?? [];
    existing.push(country);
    acc[country.currency] = existing;
    return acc;
  },
  {} as Record<Currency, CountryInfo[]>,
);
