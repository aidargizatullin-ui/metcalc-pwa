import { ProfileType, StandardDef, StandardSpec } from '../types/metal';

export const STANDARDS: StandardDef[] = [
  // Арматура (все 5 стандартов с metcalc.ru)
  {
    id: 'gost-5781-82',
    name: 'ГОСТ 5781-82',
    description: 'Арматура для железобетонных конструкций',
    type: 'rebar',
    subtype: 'default',
    metal: 'steel',
  },
  {
    id: 'gost-34028-2016',
    name: 'ГОСТ 34028-2016',
    description: 'Прокат арматурный для железобетонных конструкций',
    type: 'rebar',
    subtype: 'default',
    metal: 'steel',
  },
  {
    id: 'gost-r-52544-2006',
    name: 'ГОСТ Р 52544-2006',
    description: 'Прокат арматурный свариваемый А500С и В500С',
    type: 'rebar',
    subtype: 'default',
    metal: 'steel',
  },
  {
    id: 'tu-14-1-5254-2006',
    name: 'ТУ 14-1-5254-2006',
    description: 'Прокат арматурный для железобетонных конструкций',
    type: 'rebar',
    subtype: 'default',
    metal: 'steel',
  },
  {
    id: 'tu-14-1-5526-2006',
    name: 'ТУ 14-1-5526-2006',
    description: 'Прокат арматурный класса А500СП с эффективным профилем',
    type: 'rebar',
    subtype: 'default',
    metal: 'steel',
  },

  // Трубы
  {
    id: 'gost-10704-91',
    name: 'ГОСТ 10704-91',
    description: 'Трубы стальные электросварные прямошовные',
    type: 'pipe',
    subtype: 'round',
    metal: 'steel',
  },
  {
    id: 'gost-8639-82',
    name: 'ГОСТ 8639-82',
    description: 'Трубы стальные квадратные',
    type: 'pipe',
    subtype: 'square',
    metal: 'steel',
  },
  {
    id: 'gost-8645-68',
    name: 'ГОСТ 8645-68',
    description: 'Трубы стальные прямоугольные',
    type: 'pipe',
    subtype: 'rectangle',
    metal: 'steel',
  },

  // Уголок
  {
    id: 'gost-8509-93',
    name: 'ГОСТ 8509-93',
    description: 'Уголки стальные горячекатаные равнополочные',
    type: 'angle',
    subtype: 'equal',
    metal: 'steel',
  },
  {
    id: 'gost-8510-86',
    name: 'ГОСТ 8510-86',
    description: 'Уголки стальные горячекатаные неравнополочные',
    type: 'angle',
    subtype: 'unequal',
    metal: 'steel',
  },

  // Балка
  {
    id: 'gost-8239-89',
    name: 'ГОСТ 8239-89',
    description: 'Двутавры стальные горячекатаные',
    type: 'beam',
    subtype: 'i-beam',
    metal: 'steel',
  },

  // Швеллер
  {
    id: 'gost-8240-97',
    name: 'ГОСТ 8240-97',
    description: 'Швеллеры стальные горячекатаные',
    type: 'channel',
    subtype: 'equal',
    metal: 'steel',
  },

  // Полоса
  {
    id: 'gost-103-2006',
    name: 'ГОСТ 103-2006',
    description: 'Прокат сортовой стальной горячекатаный полосовой',
    type: 'strip',
    subtype: 'default',
    metal: 'steel',
  },

  // Лист
  {
    id: 'gost-19903-2015',
    name: 'ГОСТ 19903-2015',
    description: 'Прокат листовой горячекатаный (ширина 1250 / 1500 мм)',
    type: 'sheet',
    subtype: 'default',
    metal: 'steel',
  },

  // Квадрат
  {
    id: 'gost-2591-2006',
    name: 'ГОСТ 2591-2006',
    description: 'Прокат сортовой стальной горячекатаный квадратный',
    type: 'square',
    subtype: 'default',
    metal: 'steel',
  },

  // Круг
  {
    id: 'gost-2590-2006',
    name: 'ГОСТ 2590-2006',
    description: 'Прокат сортовой стальной горячекатаный круглый',
    type: 'round',
    subtype: 'default',
    metal: 'steel',
  },
];

function rebarRows(
  standardId: string,
  standardName: string,
  rows: Array<[number, number, number?]>
): StandardSpec[] {
  return rows.map(([d, weight, periodicD]) => ({
    id: `${standardId}-${d}`,
    standardId,
    standardName,
    type: 'rebar',
    subtype: 'default',
    name: `Арматура Ø${d}`,
    measurements: { d },
    weight,
    ro: 7850,
    periodicD,
  }));
}

export const SPECIFICATIONS: StandardSpec[] = [
  // === АРМАТУРА ГОСТ 5781-82 (полный ряд 6–80 мм) ===
  ...rebarRows('gost-5781-82', 'ГОСТ 5781-82', [
    [6, 0.222, 5.75],
    [8, 0.395, 7.5],
    [10, 0.617, 9.3],
    [12, 0.888, 11],
    [14, 1.21, 13],
    [16, 1.58, 15],
    [18, 2.0, 17],
    [20, 2.47, 19],
    [22, 2.98, 21],
    [25, 3.85, 24],
    [28, 4.83, 26.5],
    [32, 6.31, 30.5],
    [36, 7.99, 34.5],
    [40, 9.87, 38.5],
    [45, 12.48, 43],
    [50, 15.41, 48],
    [55, 18.65, 53],
    [60, 22.2, 58],
    [70, 30.21, 68],
    [80, 39.46, 78],
  ]),

  // === АРМАТУРА ГОСТ 34028-2016 ===
  ...rebarRows('gost-34028-2016', 'ГОСТ 34028-2016', [
    [4, 0.099],
    [4.5, 0.125],
    [5, 0.154],
    [5.5, 0.187],
    [6, 0.222],
    [6.5, 0.261],
    [7, 0.302],
    [8, 0.395],
    [9, 0.499],
    [10, 0.617],
    [11, 0.746],
    [12, 0.888],
    [14, 1.208],
    [16, 1.578],
    [18, 1.998],
    [20, 2.466],
    [22, 2.984],
    [25, 3.853],
    [28, 4.834],
    [32, 6.313],
    [36, 7.99],
    [40, 9.865],
  ]),

  // === АРМАТУРА ГОСТ Р 52544-2006 ===
  ...rebarRows('gost-r-52544-2006', 'ГОСТ Р 52544-2006', [
    [4, 0.099],
    [5, 0.154],
    [6, 0.222],
    [8, 0.395],
    [10, 0.616],
    [12, 0.888],
    [14, 1.208],
    [16, 1.578],
    [18, 1.998],
    [20, 2.466],
    [22, 2.984],
    [25, 3.853],
    [28, 4.834],
    [32, 6.313],
    [36, 7.99],
    [40, 9.865],
  ]),

  // === АРМАТУРА ТУ 14-1-5254-2006 ===
  ...rebarRows('tu-14-1-5254-2006', 'ТУ 14-1-5254-2006', [
    [6, 0.222],
    [8, 0.395],
    [10, 0.617],
    [12, 0.888],
    [14, 1.21],
    [16, 1.58],
    [18, 2.0],
    [20, 2.47],
    [22, 2.98],
    [25, 3.85],
    [28, 4.83],
    [32, 6.31],
    [36, 7.99],
    [40, 9.87],
  ]),

  // === АРМАТУРА ТУ 14-1-5526-2006 ===
  ...rebarRows('tu-14-1-5526-2006', 'ТУ 14-1-5526-2006', [
    [10, 0.616],
    [12, 0.888],
    [14, 1.208],
    [16, 1.578],
    [18, 1.998],
    [20, 2.466],
    [22, 2.984],
    [25, 3.853],
    [28, 4.834],
  ]),

  // === ТРУБА КРУГЛАЯ ГОСТ 10704-91 ===
  ...[
    [20, 1.5, 0.684],
    [25, 2.0, 1.13],
    [32, 2.5, 1.82],
    [40, 2.5, 2.31],
    [48, 3.0, 3.33],
    [57, 3.0, 3.99],
    [57, 3.5, 4.62],
    [76, 3.5, 6.26],
    [89, 3.5, 7.38],
    [108, 4.0, 10.26],
    [133, 4.0, 12.73],
    [159, 4.5, 17.15],
    [219, 6.0, 31.52],
  ].map(([d, s, weight]) => ({
    id: `gost-10704-91-${d}x${s}`,
    standardId: 'gost-10704-91',
    standardName: 'ГОСТ 10704-91',
    type: 'pipe' as ProfileType,
    subtype: 'round',
    name: `Труба Ø${d}×${s}`,
    measurements: { d, s },
    weight,
    ro: 7850,
  })),

  // === ТРУБА КВАДРАТНАЯ ГОСТ 8639-82 ===
  ...[
    [20, 1.5, 0.84],
    [20, 2.0, 1.08],
    [25, 2.0, 1.39],
    [30, 2.0, 1.71],
    [40, 2.0, 2.33],
    [40, 3.0, 3.36],
    [50, 2.0, 2.96],
    [50, 3.0, 4.3],
    [60, 2.0, 3.59],
    [60, 3.0, 5.25],
    [80, 3.0, 7.13],
    [100, 4.0, 11.73],
    [120, 4.0, 14.24],
  ].map(([a, s, weight]) => ({
    id: `gost-8639-82-${a}x${s}`,
    standardId: 'gost-8639-82',
    standardName: 'ГОСТ 8639-82',
    type: 'pipe' as ProfileType,
    subtype: 'square',
    name: `Труба ${a}×${a}×${s}`,
    measurements: { a, s },
    weight,
    ro: 7850,
  })),

  // === ТРУБА ПРЯМОУГОЛЬНАЯ ГОСТ 8645-68 ===
  ...[
    [40, 20, 1.5, 1.31],
    [40, 20, 2.0, 1.71],
    [40, 25, 2.0, 1.86],
    [50, 25, 2.0, 2.18],
    [60, 30, 2.0, 2.65],
    [60, 40, 2.0, 2.96],
    [60, 40, 3.0, 4.3],
    [80, 40, 3.0, 5.25],
    [100, 50, 3.0, 6.66],
    [100, 60, 4.0, 9.22],
  ].map(([a, b, s, weight]) => ({
    id: `gost-8645-68-${a}x${b}x${s}`,
    standardId: 'gost-8645-68',
    standardName: 'ГОСТ 8645-68',
    type: 'pipe' as ProfileType,
    subtype: 'rectangle',
    name: `Труба ${a}×${b}×${s}`,
    measurements: { a, b, s },
    weight,
    ro: 7850,
  })),

  // === УГОЛОК РАВНОПОЛОЧНЫЙ ГОСТ 8509-93 ===
  ...[
    [25, 3, 1.12],
    [25, 4, 1.46],
    [32, 4, 1.91],
    [40, 4, 2.42],
    [45, 4, 2.73],
    [50, 4, 3.05],
    [50, 5, 3.77],
    [63, 5, 4.81],
    [63, 6, 5.72],
    [75, 5, 5.8],
    [75, 6, 6.89],
    [90, 7, 9.61],
    [100, 8, 12.2],
    [125, 8, 15.5],
  ].map(([a, s, weight]) => ({
    id: `gost-8509-93-${a}x${s}`,
    standardId: 'gost-8509-93',
    standardName: 'ГОСТ 8509-93',
    type: 'angle' as ProfileType,
    subtype: 'equal',
    name: `Уголок ${a}×${a}×${s}`,
    measurements: { a, s },
    weight,
    ro: 7850,
  })),

  // === УГОЛОК НЕРАВНОПОЛОЧНЫЙ ГОСТ 8510-86 ===
  ...[
    [50, 32, 4, 2.5],
    [63, 40, 5, 3.91],
    [75, 50, 5, 4.79],
    [100, 63, 6, 7.53],
    [125, 80, 8, 12.57],
  ].map(([a, b, s, weight]) => ({
    id: `gost-8510-86-${a}x${b}x${s}`,
    standardId: 'gost-8510-86',
    standardName: 'ГОСТ 8510-86',
    type: 'angle' as ProfileType,
    subtype: 'unequal',
    name: `Уголок ${a}×${b}×${s}`,
    measurements: { a, b, s },
    weight,
    ro: 7850,
  })),

  // === БАЛКА ДВУТАВРОВАЯ ГОСТ 8239-89 ===
  ...[
    ['10', 100, 55, 4.5, 7.2, 9.46],
    ['12', 120, 64, 4.8, 7.3, 11.5],
    ['14', 140, 73, 4.9, 7.5, 13.7],
    ['16', 160, 81, 5.0, 7.8, 15.9],
    ['18', 180, 90, 5.1, 8.1, 18.4],
    ['20', 200, 100, 5.2, 8.4, 21.0],
    ['24', 240, 115, 5.6, 9.5, 27.3],
    ['30', 300, 135, 6.5, 10.2, 36.5],
  ].map(([num, h, b, s, t, weight]) => ({
    id: `gost-8239-89-${num}`,
    standardId: 'gost-8239-89',
    standardName: 'ГОСТ 8239-89',
    type: 'beam' as ProfileType,
    subtype: 'i-beam',
    name: `Двутавр №${num} (${h}×${b})`,
    measurements: { h: Number(h), b: Number(b), s: Number(s), t: Number(t) },
    weight: Number(weight),
    ro: 7850,
  })),

  // === ШВЕЛЛЕР ГОСТ 8240-97 ===
  ...[
    ['6.5П', 65, 36, 4.4, 7.2, 5.9],
    ['8П', 80, 40, 4.5, 7.4, 7.05],
    ['10П', 100, 46, 4.5, 7.6, 8.59],
    ['12П', 120, 52, 4.8, 7.8, 10.4],
    ['14П', 140, 58, 4.9, 8.1, 12.3],
    ['16П', 160, 64, 5.0, 8.4, 14.2],
    ['18П', 180, 70, 5.1, 8.7, 16.3],
    ['20П', 200, 76, 5.2, 9.0, 18.4],
    ['24П', 240, 90, 5.6, 10.0, 24.0],
  ].map(([num, h, b, s, t, weight]) => ({
    id: `gost-8240-97-${num}`,
    standardId: 'gost-8240-97',
    standardName: 'ГОСТ 8240-97',
    type: 'channel' as ProfileType,
    subtype: 'equal',
    name: `Швеллер ${num} (${h}×${b})`,
    measurements: { h: Number(h), b: Number(b), s: Number(s), t: Number(t) },
    weight: Number(weight),
    ro: 7850,
  })),

  // === ПОЛОСА ГОСТ 103-2006 ===
  ...[
    [20, 4, 0.63],
    [25, 4, 0.785],
    [30, 4, 0.942],
    [40, 4, 1.26],
    [40, 5, 1.57],
    [50, 4, 1.57],
    [50, 5, 1.96],
    [60, 6, 2.83],
    [80, 8, 5.02],
    [100, 10, 7.85],
  ].map(([b, a, weight]) => ({
    id: `gost-103-2006-${b}x${a}`,
    standardId: 'gost-103-2006',
    standardName: 'ГОСТ 103-2006',
    type: 'strip' as ProfileType,
    subtype: 'default',
    name: `Полоса ${b}×${a}`,
    measurements: { b, a },
    weight,
    ro: 7850,
  })),

  // === ЛИСТ ГОСТ 19903-2015 ===
  ...[
    [1250, 1.5, 14.72],
    [1250, 2, 19.63],
    [1250, 3, 29.44],
    [1250, 4, 39.25],
    [1500, 4, 47.1],
    [1500, 5, 58.88],
    [1500, 6, 70.65],
    [1500, 8, 94.2],
    [1500, 10, 117.75],
    [1500, 12, 141.3],
  ].map(([a, s, weight]) => ({
    id: `gost-19903-2015-${a}x${s}`,
    standardId: 'gost-19903-2015',
    standardName: 'ГОСТ 19903-2015',
    type: 'sheet' as ProfileType,
    subtype: 'default',
    name: `Лист ${s} мм (шир. ${a})`,
    measurements: { a, s },
    weight,
    ro: 7850,
  })),

  // === КВАДРАТ ГОСТ 2591-2006 ===
  ...[
    [8, 0.502],
    [10, 0.785],
    [12, 1.13],
    [14, 1.54],
    [16, 2.01],
    [20, 3.14],
    [25, 4.91],
    [30, 7.06],
    [40, 12.56],
    [50, 19.63],
  ].map(([a, weight]) => ({
    id: `gost-2591-2006-${a}`,
    standardId: 'gost-2591-2006',
    standardName: 'ГОСТ 2591-2006',
    type: 'square' as ProfileType,
    subtype: 'default',
    name: `Квадрат ${a}×${a}`,
    measurements: { a },
    weight,
    ro: 7850,
  })),

  // === КРУГ ГОСТ 2590-2006 ===
  ...[
    [8, 0.395],
    [10, 0.617],
    [12, 0.888],
    [14, 1.21],
    [16, 1.58],
    [18, 2.0],
    [20, 2.47],
    [25, 3.85],
    [30, 5.55],
    [40, 9.87],
    [50, 15.41],
    [60, 22.2],
  ].map(([d, weight]) => ({
    id: `gost-2590-2006-${d}`,
    standardId: 'gost-2590-2006',
    standardName: 'ГОСТ 2590-2006',
    type: 'round' as ProfileType,
    subtype: 'default',
    name: `Круг Ø${d}`,
    measurements: { d },
    weight,
    ro: 7850,
  })),
];

export function getStandardsFor(type: ProfileType, subtype: string, metal: string): StandardDef[] {
  return STANDARDS.filter((s) => s.type === type && s.subtype === subtype && s.metal === metal);
}

export function getSpecsForStandard(standardId: string): StandardSpec[] {
  return SPECIFICATIONS.filter((s) => s.standardId === standardId);
}

export function findMatchingSpecs(
  type: ProfileType,
  subtype: string,
  metal: string,
  measurements: Record<string, number | undefined>
): StandardSpec[] {
  if (metal !== 'steel') return [];
  return SPECIFICATIONS.filter((spec) => {
    if (spec.type !== type || spec.subtype !== subtype) return false;
    const keys = Object.keys(spec.measurements) as Array<keyof typeof spec.measurements>;
    return keys.every((k) => {
      const target = spec.measurements[k];
      const actual = measurements[k];
      return actual !== undefined && target !== undefined && Math.abs(actual - target) < 1e-6;
    });
  });
}
