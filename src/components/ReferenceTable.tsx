import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { SPECIFICATIONS, getStandardsFor } from '../data/standards';
import { ProfileType, StandardSpec } from '../types/metal';
import { formatNum } from '../utils/format';

interface ReferenceTableProps {
  profileType: ProfileType;
  subtype: string;
  onSelectSpec: (spec: StandardSpec) => void;
}

export const ReferenceTable: React.FC<ReferenceTableProps> = ({
  profileType,
  subtype,
  onSelectSpec,
}) => {
  const standards = useMemo(
    () => getStandardsFor(profileType, subtype, 'steel'),
    [profileType, subtype]
  );

  const [selectedStd, setSelectedStd] = useState<string>('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIFICATIONS.filter((s) => {
      if (s.type !== profileType || s.subtype !== subtype) return false;
      if (selectedStd !== 'all' && s.standardId !== selectedStd) return false;
      if (q) {
        return (
          s.name.toLowerCase().includes(q) ||
          s.standardName.toLowerCase().includes(q) ||
          String(s.weight).includes(q)
        );
      }
      return true;
    });
  }, [profileType, subtype, selectedStd, query]);

  if (standards.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-slate-500 text-sm">
        Для выбранного подтипа нет предзагруженной таблицы ГОСТ/ТУ — используйте расчёт по формуле.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h2 className="font-semibold text-slate-900">Справочные таблицы ГОСТ и ТУ</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Нажмите на строку, чтобы подставить позицию в калькулятор (плотность 7850 кг/м³)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск размера..."
              className="w-full sm:w-44 pl-8 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
            />
          </div>

          {standards.length > 1 && (
            <select
              value={selectedStd}
              onChange={(e) => setSelectedStd(e.target.value)}
              className="text-sm rounded-lg border border-slate-200 px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
            >
              <option value="all">Все стандарты ({standards.length})</option>
              {standards.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="overflow-x-auto max-h-[420px]">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-4 font-semibold">Наименование</th>
              <th className="py-2.5 px-3 font-semibold text-right">Вес 1 м, кг</th>
              <th className="py-2.5 px-3 font-semibold text-right">Метров в тонне</th>
              <th className="py-2.5 px-4 font-semibold">Стандарт</th>
              <th className="py-2.5 px-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr
                key={row.id}
                onClick={() => onSelectSpec(row)}
                className="hover:bg-teal-50/60 cursor-pointer transition-colors group"
              >
                <td className="py-2.5 px-4 font-medium text-slate-900">
                  {row.name}
                  {row.periodicD && (
                    <span className="ml-2 text-xs text-slate-400 font-normal">
                      d₁={row.periodicD} мм
                    </span>
                  )}
                </td>
                <td className="py-2.5 px-3 text-right font-mono font-semibold text-teal-800">
                  {row.weight.toFixed(3)}
                </td>
                <td className="py-2.5 px-3 text-right font-mono text-slate-600">
                  {formatNum(1000 / row.weight, 1)} м
                </td>
                <td className="py-2.5 px-4 text-xs text-slate-500">{row.standardName}</td>
                <td className="py-2.5 px-3 text-right">
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-teal-700 inline" />
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  Ничего не найдено
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
