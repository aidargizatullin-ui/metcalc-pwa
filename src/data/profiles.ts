import { ProfileDef, ProfileType } from '../types/metal';

export const PROFILES: ProfileDef[] = [
  {
    id: 'rebar',
    name: 'Арматура',
    shortName: 'Арматура',
    description: 'Стальной пруток с рифлёной поверхностью для железобетонных конструкций.',
    defaultSubtype: 'default',
    popularSizes: ['12', '10', '8', '14', '16'],
    subtypes: [
      {
        id: 'default',
        name: 'Арматура',
        measurements: [
          { key: 'd', label: 'Диаметр D', shortLabel: 'D', unit: 'мм', defaultValue: 12, placeholder: '12' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const d = Number(m.d) || 0;
          if (d <= 0) return 0;
          return (ro * d * d * Math.PI) / 4 / 1e6;
        },
      },
    ],
  },
  {
    id: 'pipe',
    name: 'Труба',
    shortName: 'Труба',
    description: 'Круглые, квадратные и прямоугольные профильные трубы.',
    defaultSubtype: 'round',
    subtypes: [
      {
        id: 'round',
        name: 'Круглая',
        measurements: [
          { key: 'd', label: 'Наружный диаметр D', shortLabel: 'D', unit: 'мм', defaultValue: 57, placeholder: '57' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 3.5, placeholder: '3.5' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const d = Number(m.d) || 0;
          const s = Number(m.s) || 0;
          if (d <= 0 || s <= 0 || s * 2 >= d) return 0;
          return (Math.PI * ro * s * (d - s)) / 1e6;
        },
      },
      {
        id: 'square',
        name: 'Квадратная',
        measurements: [
          { key: 'a', label: 'Сторона A', shortLabel: 'A', unit: 'мм', defaultValue: 40, placeholder: '40' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 2, placeholder: '2' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const s = Number(m.s) || 0;
          if (a <= 0 || s <= 0 || s * 2 >= a) return 0;
          return (ro / 7850) * 0.0157 * s * (2 * a - 2.86 * s);
        },
      },
      {
        id: 'rectangle',
        name: 'Прямоугольная',
        measurements: [
          { key: 'a', label: 'Высота A', shortLabel: 'A', unit: 'мм', defaultValue: 60, placeholder: '60' },
          { key: 'b', label: 'Ширина B', shortLabel: 'B', unit: 'мм', defaultValue: 40, placeholder: '40' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 2, placeholder: '2' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const b = Number(m.b) || 0;
          const s = Number(m.s) || 0;
          if (a <= 0 || b <= 0 || s <= 0 || s * 2 >= Math.min(a, b)) return 0;
          return (ro / 7850) * 0.0157 * s * (a + b - 2.86 * s);
        },
      },
    ],
  },
  {
    id: 'angle',
    name: 'Уголок',
    shortName: 'Уголок',
    description: 'Равнополочный и неравнополочный металлический уголок.',
    defaultSubtype: 'equal',
    subtypes: [
      {
        id: 'equal',
        name: 'Равнополочный',
        measurements: [
          { key: 'a', label: 'Ширина полки A', shortLabel: 'A', unit: 'мм', defaultValue: 50, placeholder: '50' },
          { key: 's', label: 'Толщина полки S', shortLabel: 'S', unit: 'мм', defaultValue: 5, placeholder: '5' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const s = Number(m.s) || 0;
          if (a <= 0 || s <= 0 || s >= a) return 0;
          return (ro / 1e6) * s * (2 * a - s);
        },
      },
      {
        id: 'unequal',
        name: 'Неравнополочный',
        measurements: [
          { key: 'a', label: 'Ширина полки A', shortLabel: 'A', unit: 'мм', defaultValue: 63, placeholder: '63' },
          { key: 'b', label: 'Ширина полки B', shortLabel: 'B', unit: 'мм', defaultValue: 40, placeholder: '40' },
          { key: 's', label: 'Толщина полки S', shortLabel: 'S', unit: 'мм', defaultValue: 5, placeholder: '5' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const b = Number(m.b) || 0;
          const s = Number(m.s) || 0;
          if (a <= 0 || b <= 0 || s <= 0 || s >= Math.min(a, b)) return 0;
          return (ro / 1e6) * s * (a + b - s);
        },
      },
    ],
  },
  {
    id: 'beam',
    name: 'Балка',
    shortName: 'Балка',
    description: 'Двутавровые и тавровые стальные балки для перекрытий и каркасов.',
    defaultSubtype: 'i-beam',
    subtypes: [
      {
        id: 'i-beam',
        name: 'Двутавр',
        measurements: [
          { key: 'h', label: 'Высота балки H', shortLabel: 'H', unit: 'мм', defaultValue: 200, placeholder: '200' },
          { key: 'b', label: 'Ширина полки B', shortLabel: 'B', unit: 'мм', defaultValue: 100, placeholder: '100' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 5.2, placeholder: '5.2' },
          { key: 't', label: 'Толщина полки T', shortLabel: 'T', unit: 'мм', defaultValue: 8.4, placeholder: '8.4' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const h = Number(m.h) || 0;
          const b = Number(m.b) || 0;
          const s = Number(m.s) || 0;
          const t = Number(m.t) || 0;
          if (h <= 0 || b <= 0 || s <= 0 || t <= 0 || 2 * t >= h) return 0;
          return (ro / 1e6) * (b * 2 * t + s * (h - 2 * t));
        },
      },
      {
        id: 't-beam',
        name: 'Тавр',
        measurements: [
          { key: 'h', label: 'Высота H', shortLabel: 'H', unit: 'мм', defaultValue: 100, placeholder: '100' },
          { key: 'b', label: 'Ширина полки B', shortLabel: 'B', unit: 'мм', defaultValue: 100, placeholder: '100' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 5, placeholder: '5' },
          { key: 't', label: 'Толщина полки T', shortLabel: 'T', unit: 'мм', defaultValue: 8, placeholder: '8' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const h = Number(m.h) || 0;
          const b = Number(m.b) || 0;
          const s = Number(m.s) || 0;
          const t = Number(m.t) || 0;
          if (h <= 0 || b <= 0 || s <= 0 || t <= 0 || t >= h) return 0;
          return (ro / 1e6) * (b * t + s * (h - t));
        },
      },
    ],
  },
  {
    id: 'channel',
    name: 'Швеллер',
    shortName: 'Швеллер',
    description: 'П-образный гнутый и горячекатаный профиль.',
    defaultSubtype: 'equal',
    subtypes: [
      {
        id: 'equal',
        name: 'Равнополочный',
        measurements: [
          { key: 'h', label: 'Высота H', shortLabel: 'H', unit: 'мм', defaultValue: 100, placeholder: '100' },
          { key: 'b', label: 'Ширина полки B', shortLabel: 'B', unit: 'мм', defaultValue: 46, placeholder: '46' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 4.5, placeholder: '4.5' },
          { key: 't', label: 'Толщина полки T', shortLabel: 'T', unit: 'мм', defaultValue: 7.6, placeholder: '7.6' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const h = Number(m.h) || 0;
          const b = Number(m.b) || 0;
          const s = Number(m.s) || 0;
          const t = Number(m.t) || s;
          if (h <= 0 || b <= 0 || s <= 0 || 2 * t >= h) return 0;
          return (ro / 1e6) * (2 * b * t + s * (h - 2 * t));
        },
      },
      {
        id: 'unequal',
        name: 'Неравнополочный',
        measurements: [
          { key: 'h', label: 'Высота H', shortLabel: 'H', unit: 'мм', defaultValue: 100, placeholder: '100' },
          { key: 'b', label: 'Верхняя полка B', shortLabel: 'B', unit: 'мм', defaultValue: 50, placeholder: '50' },
          { key: 'a', label: 'Нижняя полка A', shortLabel: 'A', unit: 'мм', defaultValue: 32, placeholder: '32' },
          { key: 's', label: 'Толщина стенки S', shortLabel: 'S', unit: 'мм', defaultValue: 4, placeholder: '4' },
          { key: 't', label: 'Толщина полки T', shortLabel: 'T', unit: 'мм', defaultValue: 4, placeholder: '4' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const h = Number(m.h) || 0;
          const b = Number(m.b) || 0;
          const a = Number(m.a) || 0;
          const s = Number(m.s) || 0;
          const t = Number(m.t) || s;
          if (h <= 0 || b <= 0 || a <= 0 || s <= 0 || 2 * t >= h) return 0;
          return (ro / 1e6) * ((a + b) * t + s * (h - 2 * t));
        },
      },
    ],
  },
  {
    id: 'strip',
    name: 'Полоса',
    shortName: 'Полоса',
    description: 'Металлическая полоса прямоугольного сечения.',
    defaultSubtype: 'default',
    subtypes: [
      {
        id: 'default',
        name: 'Полоса',
        measurements: [
          { key: 'b', label: 'Ширина B', shortLabel: 'B', unit: 'мм', defaultValue: 40, placeholder: '40' },
          { key: 'a', label: 'Толщина A', shortLabel: 'A', unit: 'мм', defaultValue: 4, placeholder: '4' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const b = Number(m.b) || 0;
          if (a <= 0 || b <= 0) return 0;
          return (ro / 1e6) * a * b;
        },
      },
    ],
  },
  {
    id: 'sheet',
    name: 'Лист',
    shortName: 'Лист',
    description: 'Горячекатаный и холоднокатаный листовой прокат (расчёт на 1 пог. метр при заданной ширине).',
    defaultSubtype: 'default',
    subtypes: [
      {
        id: 'default',
        name: 'Лист',
        measurements: [
          { key: 'a', label: 'Ширина листа A', shortLabel: 'A', unit: 'мм', defaultValue: 1250, placeholder: '1250' },
          { key: 's', label: 'Толщина S', shortLabel: 'S', unit: 'мм', defaultValue: 3, placeholder: '3' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          const s = Number(m.s) || 0;
          if (a <= 0 || s <= 0) return 0;
          return (ro / 1e6) * a * s;
        },
      },
    ],
  },
  {
    id: 'square',
    name: 'Квадрат',
    shortName: 'Квадрат',
    description: 'Полнотелый пруток квадратного сечения.',
    defaultSubtype: 'default',
    subtypes: [
      {
        id: 'default',
        name: 'Квадрат',
        measurements: [
          { key: 'a', label: 'Сторона A', shortLabel: 'A', unit: 'мм', defaultValue: 12, placeholder: '12' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const a = Number(m.a) || 0;
          if (a <= 0) return 0;
          return (ro / 1e6) * a * a;
        },
      },
    ],
  },
  {
    id: 'round',
    name: 'Круг',
    shortName: 'Круг',
    description: 'Полнотелый гладкий пруток круглого сечения.',
    defaultSubtype: 'default',
    subtypes: [
      {
        id: 'default',
        name: 'Круг',
        measurements: [
          { key: 'd', label: 'Диаметр D', shortLabel: 'D', unit: 'мм', defaultValue: 16, placeholder: '16' },
        ],
        calculateWeightPerMeter: (m, ro) => {
          const d = Number(m.d) || 0;
          if (d <= 0) return 0;
          return (ro / 1e6) * d * d * (Math.PI / 4);
        },
      },
    ],
  },
];

export function getProfileById(id: ProfileType): ProfileDef {
  return PROFILES.find((p) => p.id === id) ?? PROFILES[0];
}
