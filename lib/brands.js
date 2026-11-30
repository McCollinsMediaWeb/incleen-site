import incleen from '@/content/seed/incleen.json';

export const SEEDS = { 'incleen': incleen };
export const BRANDS = Object.keys(SEEDS);
export const MAIN = 'incleen';

export function isBrand(b) {
  return Object.prototype.hasOwnProperty.call(SEEDS, b);
}
