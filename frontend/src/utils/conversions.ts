export type UnitKey = 'acre' | 'guntha' | 'gajam' | 'sqft';

export interface ConversionResult {
  acres: number;
  guntha: number;
  gajam: number;
  squareFeet: number;
}

const SQFT_PER_ACRE = 43560.0;
const GAJAM_PER_GUNTHA = 121.0;
const SQFT_PER_GAJAM = 9.0;

function toSquareFeet(value: number, unit: UnitKey): number {
  switch (unit) {
    case 'acre':
      return value * SQFT_PER_ACRE;
    case 'guntha':
      return value * GAJAM_PER_GUNTHA * SQFT_PER_GAJAM;
    case 'gajam':
      return value * SQFT_PER_GAJAM;
    case 'sqft':
      return value;
  }
}

export function convert(value: number, unit: UnitKey): ConversionResult {
  if (value < 0) throw new Error('Value must be non-negative');
  const sqFt = toSquareFeet(value, unit);
  return {
    acres: sqFt / SQFT_PER_ACRE,
    guntha: sqFt / (GAJAM_PER_GUNTHA * SQFT_PER_GAJAM),
    gajam: sqFt / SQFT_PER_GAJAM,
    squareFeet: sqFt
  };
}


