// Currency is a per-device choice. Until somebody picks one it follows the
// phone's region, so a UK phone opens in pounds without being asked.
const CURRENCY_KEY = "budget:currency";
export const CURRENCIES = ["£", "$", "€"];

const EURO = new Set([
  "AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT",
  "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
]);
const DOLLAR = new Set(["US", "CA", "AU", "NZ", "SG", "HK"]);

export const currencyForLocale = (locale = "") => {
  const region = locale.split("-").slice(1).find((p) => /^[A-Z]{2}$/.test(p));
  if (EURO.has(region)) return "€";
  if (DOLLAR.has(region)) return "$";
  return "£";
};

let symbol = null;
export const getCurrency = () => {
  if (symbol) return symbol;
  try {
    const saved = window.localStorage.getItem(CURRENCY_KEY);
    if (CURRENCIES.includes(saved)) return (symbol = saved);
  } catch {
    // Storage blocked: fall back to the region.
  }
  return currencyForLocale(globalThis.navigator?.language);
};
export const setCurrency = (next) => {
  symbol = next;
  try {
    window.localStorage.setItem(CURRENCY_KEY, next);
  } catch {
    // The choice still applies until the app closes.
  }
};
// A restored backup can carry a different choice, so forget the cached one.
export const resetCurrencyCache = () => {
  symbol = null;
};

export const money = (n) =>
  (n < 0 ? "-" : "") +
  getCurrency() +
  Math.abs(Math.round(n)).toLocaleString("en-GB");

export const ordinal = (n) => {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]}`;
};
