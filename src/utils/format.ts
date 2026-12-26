import { EstimateItem, Measurements, ProfileType } from '../types/metal';

export function formatNum(val: number, decimals = 2): string {
  if (!Number.isFinite(val) || val <= 0) return '—';
  return val.toLocaleString('ru-RU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatDimensions(
  type: ProfileType,
  subtype: string,
  m: Measurements
): string {
  const f = (v?: number) => (v !== undefined && v > 0 ? String(v) : '?');
  switch (type) {
    case 'rebar':
    case 'round':
      return `Ø${f(m.d)} мм`;
    case 'square':
      return `${f(m.a)}×${f(m.a)} мм`;
    case 'strip':
      return `${f(m.b)}×${f(m.a)} мм`;
    case 'sheet':
      return `шир. ${f(m.a)} × толщ. ${f(m.s)} мм`;
    case 'pipe':
      if (subtype === 'round') return `Ø${f(m.d)}×${f(m.s)} мм`;
      if (subtype === 'square') return `${f(m.a)}×${f(m.a)}×${f(m.s)} мм`;
      return `${f(m.a)}×${f(m.b)}×${f(m.s)} мм`;
    case 'angle':
      if (subtype === 'equal') return `${f(m.a)}×${f(m.a)}×${f(m.s)} мм`;
      return `${f(m.a)}×${f(m.b)}×${f(m.s)} мм`;
    case 'beam':
      return `H${f(m.h)}×B${f(m.b)}×S${f(m.s)}×T${f(m.t)} мм`;
    case 'channel':
      if (subtype === 'equal') return `H${f(m.h)}×B${f(m.b)}×S${f(m.s)}×T${f(m.t)} мм`;
      return `H${f(m.h)}×B${f(m.b)}×A${f(m.a)}×S${f(m.s)} мм`;
  }
}

export function buildEstimateText(items: EstimateItem[]): string {
  const lines: string[] = ['СМЕТА МЕТАЛЛОПРОКАТА (MetCalc)', ''];
  let totalKg = 0;
  let totalRub = 0;

  items.forEach((item, idx) => {
    totalKg += item.totalWeight;
    if (item.totalPrice) totalRub += item.totalPrice;
    const pricePart = item.totalPrice
      ? ` | ${formatNum(item.totalPrice, 2)} ₽`
      : '';
    lines.push(
      `${idx + 1}. ${item.profileName}${item.subtypeName !== item.profileName ? ` (${item.subtypeName})` : ''} ${item.dimensionsLabel} [${item.metalName}, ${item.sourceLabel}] — ${formatNum(item.length, 2)} м = ${formatNum(item.totalWeight, 2)} кг${pricePart}`
    );
  });

  lines.push('');
  lines.push(`ИТОГО вес: ${formatNum(totalKg, 2)} кг (${formatNum(totalKg / 1000, 3)} т)`);
  if (totalRub > 0) {
    lines.push(`ИТОГО стоимость: ${formatNum(totalRub, 2)} ₽`);
  }
  return lines.join('\n');
}

export function downloadEstimateCsv(items: EstimateItem[]): void {
  const header = [
    '№',
    'Вид проката',
    'Подтип',
    'Размеры',
    'Металл',
    'Источник / ГОСТ',
    'Вес 1 м (кг)',
    'Длина (м)',
    'Общий вес (кг)',
    'Вес (т)',
    'Цена за м (₽)',
    'Сумма (₽)',
  ];

  const escape = (v: string | number | undefined) => {
    const s = v === undefined ? '' : String(v);
    return `"${s.replace(/"/g, '""')}"`;
  };

  const rows = items.map((it, idx) => [
    idx + 1,
    it.profileName,
    it.subtypeName,
    it.dimensionsLabel,
    it.metalName,
    it.sourceLabel,
    it.weightPerMeter.toFixed(4).replace('.', ','),
    it.length.toFixed(2).replace('.', ','),
    it.totalWeight.toFixed(3).replace('.', ','),
    (it.totalWeight / 1000).toFixed(4).replace('.', ','),
    it.pricePerMeter ? it.pricePerMeter.toFixed(2).replace('.', ',') : '',
    it.totalPrice ? it.totalPrice.toFixed(2).replace('.', ',') : '',
  ]);

  const totalKg = items.reduce((acc, i) => acc + i.totalWeight, 0);
  const totalRub = items.reduce((acc, i) => acc + (i.totalPrice || 0), 0);

  rows.push([
    '',
    'ИТОГО',
    '',
    '',
    '',
    '',
    '',
    '',
    totalKg.toFixed(3).replace('.', ','),
    (totalKg / 1000).toFixed(4).replace('.', ','),
    '',
    totalRub > 0 ? totalRub.toFixed(2).replace('.', ',') : '',
  ]);

  const csvContent =
    '\uFEFF' + [header, ...rows].map((r) => r.map(escape).join(';')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `smeta-metcalc-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
