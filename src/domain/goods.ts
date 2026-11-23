import type { HalalStatus, Product } from './types';

export interface GoodsSummary {
  total: number;
  verified: number;
  pending: number;
  unverified: number;
}

export const summariseGoods = (products: Product[]): GoodsSummary => ({
  total: products.length,
  verified: products.filter((product) => product.halalStatus === 'verified').length,
  pending: products.filter((product) => product.halalStatus === 'pending').length,
  unverified: products.filter((product) => product.halalStatus === 'unverified').length,
});

/**
 * Overall label for a supplier's *listed goods*, used for things like map pin
 * colour. It is not a shop-level halal status and is never shown as one.
 */
export const summariseGoodsStatus = (products: Product[]): HalalStatus => {
  if (products.length === 0) return 'unverified';
  if (products.every((product) => product.halalStatus === 'verified')) return 'verified';
  if (products.some((product) => product.halalStatus === 'pending')) return 'pending';
  return 'unverified';
};
