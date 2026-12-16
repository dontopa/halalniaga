import { describe, expect, it } from 'vitest';
import { parseCoords, parseShops } from './places';

describe('parseShops', () => {
  it('reads pasted lines and works out area, distance and unique ids', () => {
    const { shops, invalid } = parseShops(
      [
        'papanuk (pusat sembelihan) 5.844513926687888, 116.0462714778905',
        'SDS beufort 5.386082130675659, 115.75211291222301 ',
        '',
        'SDS beufort 5.386082130675659, 115.75211291222301',
      ].join('\n'),
      ['sup-sds-beufort'],
    );
    expect(invalid).toEqual([]);
    expect(shops.map((shop) => [shop.name, shop.area, shop.id])).toEqual([
      ['papanuk (pusat sembelihan)', 'Kinarut', 'sup-papanuk-pusat-sembelihan'],
      ['SDS beufort', 'Beaufort', 'sup-sds-beufort-2'],
      ['SDS beufort', 'Beaufort', 'sup-sds-beufort-3'],
    ]);
    expect(shops[1].distanceKm).toBeGreaterThan(60);
    expect(shops[1].distanceKm).toBeLessThan(80);
  });

  it('reports lines without a name, without coordinates, or swapped', () => {
    const lines = ['6.06, 116.18', 'Kedai Ali', 'Kedai Abu 116.18, 6.06'];
    expect(parseShops(lines.join('\n'), []).invalid).toEqual(lines);
    expect(parseCoords('3.1390, 101.6869')).toBeNull(); // Kuala Lumpur
  });
});
