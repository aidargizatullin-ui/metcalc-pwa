import { MetalDef } from '../types/metal';

export const METALS: MetalDef[] = [
  {
    id: 'steel',
    name: 'Сталь',
    defaultRo: 7850,
    grades: [
      { id: 'carbon', name: 'Углеродистая сталь (стандарт)', ro: 7850 },
      { id: 'st3', name: 'Ст3сп / Ст3пс / А500С', ro: 7850 },
      { id: 'st09g2s', name: '09Г2С (низколегированная)', ro: 7850 },
      { id: 'st20', name: 'Сталь 20', ro: 7859 },
      { id: 'st45', name: 'Сталь 45', ro: 7826 },
      { id: 'st40x', name: '40Х', ro: 7820 },
      { id: 'st65g', name: '65Г (рессорно-пружинная)', ro: 7850 },
      { id: 'shx15', name: 'ШХ15 (подшипниковая)', ro: 7812 },
      { id: 'u8', name: 'У8 / У8А (инструментальная)', ro: 7830 },
      { id: 'r6m5', name: 'Р6М5 (быстрорежущая)', ro: 8200 },
      { id: 'r18', name: 'Р18 (быстрорежущая)', ro: 8800 },
    ],
  },
  {
    id: 'stainless-steel',
    name: 'Нержавеющая сталь',
    defaultRo: 7900,
    grades: [
      { id: 'aisi304', name: 'AISI 304 (08Х18Н10)', ro: 7900 },
      { id: 'aisi316', name: 'AISI 316 (08Х17Н13М2)', ro: 7980 },
      { id: 'aisi321', name: 'AISI 321 (12Х18Н10Т)', ro: 7920 },
      { id: 'aisi430', name: 'AISI 430 (12Х17)', ro: 7700 },
      { id: 'aisi201', name: 'AISI 201 (12Х15Г9НД)', ro: 7810 },
    ],
  },
  {
    id: 'aluminium',
    name: 'Алюминий',
    defaultRo: 2700,
    grades: [
      { id: 'al-std', name: 'Алюминий (стандарт)', ro: 2700 },
      { id: 'ad31', name: 'АД31 / 6063', ro: 2710 },
      { id: 'amg6', name: 'АМг6', ro: 2640 },
      { id: 'd16', name: 'Д16Т (дюралюминий)', ro: 2780 },
    ],
  },
  {
    id: 'cuprum',
    name: 'Медь',
    defaultRo: 8960,
    grades: [
      { id: 'm1', name: 'М1 / М2 / М3', ro: 8960 },
      { id: 'm0', name: 'М0 (бескислородная)', ro: 8940 },
    ],
  },
  {
    id: 'brass',
    name: 'Латунь',
    defaultRo: 8500,
    grades: [
      { id: 'l63', name: 'Л63', ro: 8440 },
      { id: 'ls59', name: 'ЛС59-1', ro: 8500 },
      { id: 'l68', name: 'Л68', ro: 8530 },
    ],
  },
  {
    id: 'bronze',
    name: 'Бронза',
    defaultRo: 8800,
    grades: [
      { id: 'braj9', name: 'БрАЖ9-4', ro: 7500 },
      { id: 'brof', name: 'БрОФ10-1', ro: 8800 },
      { id: 'brkmts', name: 'БрКМц3-1', ro: 8500 },
    ],
  },
  {
    id: 'titanium',
    name: 'Титан',
    defaultRo: 4505,
    grades: [
      { id: 'vt1-0', name: 'ВТ1-0', ro: 4505 },
      { id: 'vt6', name: 'ВТ6 (Ti-6Al-4V)', ro: 4430 },
    ],
  },
  {
    id: 'cast-iron',
    name: 'Чугун',
    defaultRo: 7200,
    grades: [
      { id: 'sch20', name: 'СЧ20 (серый чугун)', ro: 7200 },
      { id: 'vch40', name: 'ВЧ40 (высокопрочный)', ro: 7300 },
    ],
  },
  {
    id: 'zinc',
    name: 'Цинк',
    defaultRo: 7133,
    grades: [{ id: 'zn-std', name: 'Цинк Ц0 / Ц1', ro: 7133 }],
  },
  {
    id: 'plumbum',
    name: 'Свинец',
    defaultRo: 11340,
    grades: [{ id: 'pb-std', name: 'Свинец С1 / С2', ro: 11340 }],
  },
  {
    id: 'magnesium',
    name: 'Магний',
    defaultRo: 1738,
    grades: [{ id: 'mg-std', name: 'Магний Мг90', ro: 1738 }],
  },
  {
    id: 'nickel',
    name: 'Никель',
    defaultRo: 8900,
    grades: [{ id: 'ni-std', name: 'Никель НП2', ro: 8900 }],
  },
  {
    id: 'tin',
    name: 'Олово',
    defaultRo: 7310,
    grades: [{ id: 'sn-std', name: 'Олово О1', ro: 7310 }],
  },
  {
    id: 'silver',
    name: 'Серебро',
    defaultRo: 10500,
    grades: [{ id: 'ag-std', name: 'Серебро 999', ro: 10500 }],
  },
  {
    id: 'aurum',
    name: 'Золото',
    defaultRo: 19320,
    grades: [{ id: 'au-std', name: 'Золото 999', ro: 19320 }],
  },
  {
    id: 'platinum',
    name: 'Платина',
    defaultRo: 21450,
    grades: [{ id: 'pt-std', name: 'Платина', ro: 21450 }],
  },
  {
    id: 'palladium',
    name: 'Палладий',
    defaultRo: 12020,
    grades: [{ id: 'pd-std', name: 'Палладий', ro: 12020 }],
  },
];

export function getMetalById(id: string): MetalDef {
  return METALS.find((m) => m.id === id) ?? METALS[0];
}
