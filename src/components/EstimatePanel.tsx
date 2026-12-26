import React, { useState } from 'react';
import { Check, ClipboardCopy, Download, FileSpreadsheet, Trash2 } from 'lucide-react';
import { EstimateItem } from '../types/metal';
import { buildEstimateText, downloadEstimateCsv, formatNum } from '../utils/format';

interface EstimatePanelProps {
  items: EstimateItem[];
  onRemove: (id: string) => void;
  onUpdateLength: (id: string, length: number) => void;
  onClear: () => void;
}

export const EstimatePanel: React.FC<EstimatePanelProps> = ({
  items,
  onRemove,
  onUpdateLength,
  onClear,
}) => {
  const [copied, setCopied] = useState(false);

  const totalKg = items.reduce((sum, item) => sum + item.totalWeight, 0);
  const totalTons = totalKg / 1000;
  const totalPrice = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildEstimateText(items));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-teal-700" />
          <div>
            <h2 className="font-semibold text-slate-900 leading-tight">Спецификация / Смета</h2>
            <p className="text-xs text-slate-500">
              Позиций: {items.length}
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-slate-500 hover:text-rose-600 px-2 py-1 rounded-lg hover:bg-rose-50 transition-colors"
          >
            Очистить
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="p-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-slate-700">Смета пока пуста</p>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            Рассчитайте нужный прокат в калькуляторе и нажмите «Добавить в смету», чтобы собрать общий заказ.
          </p>
        </div>
      ) : (
        <>
          <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="p-3.5 hover:bg-slate-50/70 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-slate-900 truncate">
                      {item.profileName}
                      {item.subtypeName !== item.profileName && (
                        <span className="text-slate-500 font-normal"> · {item.subtypeName}</span>
                      )}{' '}
                      <span className="text-teal-800">{item.dimensionsLabel}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap gap-x-2">
                      <span>{item.metalName}</span>
                      <span>•</span>
                      <span>{item.sourceLabel}</span>
                      <span>•</span>
                      <span>{item.weightPerMeter.toFixed(3)} кг/м</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    title="Удалить позицию"
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500">Длина:</span>
                    <input
                      type="number"
                      min="0.1"
                      step="any"
                      value={item.length}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (Number.isFinite(val) && val >= 0) {
                          onUpdateLength(item.id, val);
                        }
                      }}
                      className="w-20 px-2 py-1 text-xs font-mono border border-slate-200 rounded-md focus:outline-none focus:border-teal-600"
                    />
                    <span className="text-xs text-slate-500">м</span>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-semibold text-slate-900 font-mono">
                      {formatNum(item.totalWeight, 2)} кг
                    </div>
                    {item.totalPrice !== undefined && item.totalPrice > 0 && (
                      <div className="text-xs text-teal-700 font-medium font-mono">
                        {formatNum(item.totalPrice, 2)} ₽
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-teal-50/70 border-t border-teal-100 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-2.5 border border-teal-100">
                <div className="text-[11px] uppercase tracking-wide text-slate-500 font-medium">
                  Общий вес
                </div>
                <div className="text-base font-bold text-slate-900 font-mono mt-0.5">
                  {formatNum(totalKg, 2)} кг
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  {formatNum(totalTons, 3)} т
                </div>
              </div>

              <div className="bg-white rounded-xl p-2.5 border border-teal-100">
                <div className="text-[11px] uppercase tracking-wide text-slate-500 font-medium">
                  Итого сумма
                </div>
                <div className="text-base font-bold text-teal-800 font-mono mt-0.5">
                  {totalPrice > 0 ? `${formatNum(totalPrice, 2)} ₽` : '—'}
                </div>
                <div className="text-xs text-slate-500">
                  {totalPrice > 0 ? 'по указанным ценам' : 'цены не указаны'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-[0.99] transition"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Скопировано</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="w-4 h-4" />
                    <span>Копировать</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => downloadEstimateCsv(items)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 active:scale-[0.99] transition"
              >
                <Download className="w-4 h-4" />
                <span>Excel (CSV)</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
