import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Plus,
  Table2,
  WifiOff,
} from 'lucide-react';
import { METALS, getMetalById } from './data/metals';
import { PROFILES, getProfileById } from './data/profiles';
import {
  findMatchingSpecs,
  getSpecsForStandard,
  getStandardsFor,
} from './data/standards';
import { EstimateItem, Measurements, ProfileType, StandardSpec } from './types/metal';
import { formatDimensions, formatNum } from './utils/format';
import { ProfileDiagram, ProfileIcon } from './components/ProfileIcons';
import { ReferenceTable } from './components/ReferenceTable';
import { EstimatePanel } from './components/EstimatePanel';

const ESTIMATE_STORAGE_KEY = 'metcalc_pwa_estimate_v1';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  // Active profile & subtype
  const [profileType, setProfileType] = useState<ProfileType>('rebar');
  const profile = useMemo(() => getProfileById(profileType), [profileType]);
  const [subtypeId, setSubtypeId] = useState<string>('default');

  const subtype = useMemo(
    () => profile.subtypes.find((s) => s.id === subtypeId) ?? profile.subtypes[0],
    [profile, subtypeId]
  );

  // Calculation mode: 'size' (by dimensions) vs 'standard' (from GOST/TU directory)
  const [mode, setMode] = useState<'size' | 'standard'>('size');

  // Metal & grade
  const [metalId, setMetalId] = useState<string>('steel');
  const metal = useMemo(() => getMetalById(metalId), [metalId]);
  const [gradeId, setGradeId] = useState<string>('carbon');
  const [customRo, setCustomRo] = useState<number>(7850);

  // Dimensions
  const [measurements, setMeasurements] = useState<Measurements>({ d: 12 });

  // Standards selection
  const availableStandards = useMemo(
    () => getStandardsFor(profileType, subtype.id, metalId),
    [profileType, subtype.id, metalId]
  );
  const [selectedStandardId, setSelectedStandardId] = useState<string>('');
  const [selectedSpecId, setSelectedSpecId] = useState<string>('');

  // In 'size' mode: allow user to pick either a matching GOST spec or 'formula'
  const matchingSpecs = useMemo(
    () => findMatchingSpecs(profileType, subtype.id, metalId, measurements),
    [profileType, subtype.id, metalId, measurements]
  );
  const [activeMatchId, setActiveMatchId] = useState<string>('auto');

  // Quantity & price inputs
  const [lengthStr, setLengthStr] = useState<string>('6');
  const [weightStr, setWeightStr] = useState<string>('1000');
  const [pricePerMeterStr, setPricePerMeterStr] = useState<string>('');
  const [pricePerTonStr, setPricePerTonStr] = useState<string>('');

  // Estimate / Specification items
  const [estimateItems, setEstimateItems] = useState<EstimateItem[]>(() => {
    try {
      const raw = localStorage.getItem(ESTIMATE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EstimateItem[]) : [];
    } catch {
      return [];
    }
  });

  // Mobile navigation tab
  const [mobileTab, setMobileTab] = useState<'calc' | 'tables' | 'estimate'>('calc');

  // Copy toast & added feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  // PWA install prompt & offline state
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  useEffect(() => {
    try {
      localStorage.setItem(ESTIMATE_STORAGE_KEY, JSON.stringify(estimateItems));
    } catch {
      // ignore storage errors
    }
  }, [estimateItems]);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Switch profile
  const handleSelectProfile = (nextType: ProfileType) => {
    const nextProf = getProfileById(nextType);
    const nextSub = nextProf.subtypes.find((s) => s.id === nextProf.defaultSubtype) ?? nextProf.subtypes[0];
    setProfileType(nextType);
    setSubtypeId(nextSub.id);
    const defaults: Measurements = {};
    nextSub.measurements.forEach((m) => {
      defaults[m.key] = m.defaultValue;
    });
    setMeasurements(defaults);
    setActiveMatchId('auto');
    setMode('size');
    setMobileTab('calc');
  };

  // Switch subtype
  const handleSelectSubtype = (nextSubId: string) => {
    const nextSub = profile.subtypes.find((s) => s.id === nextSubId);
    if (!nextSub) return;
    setSubtypeId(nextSub.id);
    const defaults: Measurements = {};
    nextSub.measurements.forEach((m) => {
      defaults[m.key] = m.defaultValue;
    });
    setMeasurements(defaults);
    setActiveMatchId('auto');
  };

  // Switch metal
  const handleSelectMetal = (nextMetalId: string) => {
    const nextMetal = getMetalById(nextMetalId);
    setMetalId(nextMetalId);
    setGradeId(nextMetal.grades[0].id);
    setCustomRo(nextMetal.grades[0].ro);
    if (nextMetalId !== 'steel') {
      setMode('size');
    }
  };

  // Switch grade
  const handleSelectGrade = (nextGradeId: string) => {
    setGradeId(nextGradeId);
    const found = metal.grades.find((g) => g.id === nextGradeId);
    if (found) setCustomRo(found.ro);
  };

  // Sync standards dropdown when switching to 'standard' mode
  useEffect(() => {
    if (availableStandards.length > 0) {
      const validStd = availableStandards.find((s) => s.id === selectedStandardId)
        ? selectedStandardId
        : availableStandards[0].id;
      setSelectedStandardId(validStd);
      const specs = getSpecsForStandard(validStd);
      if (specs.length > 0 && !specs.some((sp) => sp.id === selectedSpecId)) {
        setSelectedSpecId(specs[0].id);
      }
    } else {
      setSelectedStandardId('');
      setSelectedSpecId('');
    }
  }, [availableStandards, selectedStandardId, selectedSpecId]);

  const specsForSelectedStd = useMemo(
    () => (selectedStandardId ? getSpecsForStandard(selectedStandardId) : []),
    [selectedStandardId]
  );

  // Determine active spec & weight per meter
  const formulaWeightPerMeter = useMemo(
    () => subtype.calculateWeightPerMeter(measurements, customRo),
    [subtype, measurements, customRo]
  );

  const activeSpec: StandardSpec | null = useMemo(() => {
    if (mode === 'standard') {
      return specsForSelectedStd.find((s) => s.id === selectedSpecId) ?? null;
    }
    if (activeMatchId === 'formula') return null;
    if (activeMatchId === 'auto') return matchingSpecs[0] ?? null;
    return matchingSpecs.find((s) => s.id === activeMatchId) ?? matchingSpecs[0] ?? null;
  }, [mode, specsForSelectedStd, selectedSpecId, activeMatchId, matchingSpecs]);

  // Effective weight per 1 meter (kg/m)
  const weightPerMeter = useMemo(() => {
    if (activeSpec) {
      // Scale slightly if user picked a non-7850 steel grade
      return activeSpec.weight * (customRo / activeSpec.ro);
    }
    return formulaWeightPerMeter;
  }, [activeSpec, customRo, formulaWeightPerMeter]);

  const effectiveMeasurements: Measurements = useMemo(() => {
    if (mode === 'standard' && activeSpec) {
      return activeSpec.measurements;
    }
    return measurements;
  }, [mode, activeSpec, measurements]);

  // Derived calculations
  const lengthVal = parseFloat(lengthStr.replace(',', '.')) || 0;
  const weightVal = parseFloat(weightStr.replace(',', '.')) || 0;
  const pricePerMeterVal = parseFloat(pricePerMeterStr.replace(',', '.')) || 0;
  const pricePerTonVal = parseFloat(pricePerTonStr.replace(',', '.')) || 0;

  const totalWeightFromLength = weightPerMeter > 0 && lengthVal > 0 ? weightPerMeter * lengthVal : 0;
  const totalLengthFromWeight = weightPerMeter > 0 && weightVal > 0 ? weightVal / weightPerMeter : 0;
  const pricePerTonFromMeter =
    weightPerMeter > 0 && pricePerMeterVal > 0 ? (1000 / weightPerMeter) * pricePerMeterVal : 0;
  const pricePerMeterFromTon =
    weightPerMeter > 0 && pricePerTonVal > 0 ? (weightPerMeter * pricePerTonVal) / 1000 : 0;

  const effectivePricePerMeter =
    pricePerMeterVal > 0 ? pricePerMeterVal : pricePerMeterFromTon > 0 ? pricePerMeterFromTon : 0;
  const totalCostForLength =
    effectivePricePerMeter > 0 && lengthVal > 0 ? effectivePricePerMeter * lengthVal : 0;

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // ignore
    }
  };

  const handleSelectFromTable = (spec: StandardSpec) => {
    setMetalId('steel');
    setGradeId('carbon');
    setCustomRo(7850);
    setMode('standard');
    setSelectedStandardId(spec.standardId);
    setSelectedSpecId(spec.id);
    setMeasurements(spec.measurements);
    setMobileTab('calc');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToEstimate = () => {
    if (weightPerMeter <= 0 || lengthVal <= 0) return;
    const grade = metal.grades.find((g) => g.id === gradeId);
    const newItem: EstimateItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
      profileType,
      profileName: profile.name,
      subtypeName: subtype.name,
      metalName: metal.name,
      gradeName: grade?.name ?? metal.name,
      ro: customRo,
      sourceLabel: activeSpec ? activeSpec.standardName : 'По формуле',
      dimensionsLabel: formatDimensions(profileType, subtype.id, effectiveMeasurements),
      weightPerMeter,
      length: lengthVal,
      totalWeight: weightPerMeter * lengthVal,
      pricePerMeter: effectivePricePerMeter > 0 ? effectivePricePerMeter : undefined,
      pricePerTon:
        pricePerTonVal > 0
          ? pricePerTonVal
          : pricePerTonFromMeter > 0
            ? pricePerTonFromMeter
            : undefined,
      totalPrice: totalCostForLength > 0 ? totalCostForLength : undefined,
    };
    setEstimateItems((prev) => [newItem, ...prev]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleRemoveEstimateItem = (id: string) => {
    setEstimateItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateEstimateLength = (id: string, nextLength: number) => {
    setEstimateItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const totalWeight = item.weightPerMeter * nextLength;
        const totalPrice = item.pricePerMeter ? item.pricePerMeter * nextLength : undefined;
        return { ...item, length: nextLength, totalWeight, totalPrice };
      })
    );
  };

  const handleInstallPwa = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    setInstallEvent(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-20 lg:pb-0">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-teal-700 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center font-bold text-teal-100 border border-white/20">
              M
            </div>
            <div>
              <div className="font-bold tracking-tight leading-none text-base">
                MetCalc <span className="text-teal-200 font-normal text-xs">PWA</span>
              </div>
              <div className="text-[11px] text-teal-100/80 hidden sm:block">
                Калькулятор металлопроката и сметы · Офлайн
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isOffline && (
              <span className="inline-flex items-center gap-1 text-xs bg-amber-500/20 text-amber-100 border border-amber-300/30 px-2.5 py-1 rounded-full">
                <WifiOff className="w-3.5 h-3.5" />
                Офлайн
              </span>
            )}

            {installEvent && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white text-teal-800 hover:bg-teal-50 px-3 py-1.5 rounded-lg shadow-sm transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Установить</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Profile Strip */}
      <div className="lg:hidden sticky top-14 z-20 bg-white border-b border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-1.5 px-3 py-2 w-max">
          {PROFILES.map((p) => {
            const active = p.id === profileType;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProfile(p.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                  active
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <ProfileIcon type={p.id} className="w-3.5 h-3.5" />
                <span>{p.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-4 py-4 sm:py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Desktop Left Sidebar: 9 Profiles */}
        <aside className="hidden lg:block lg:col-span-2 sticky top-20">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-2 space-y-1">
            <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Металлопрокат
            </div>
            {PROFILES.map((p) => {
              const active = p.id === profileType;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProfile(p.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition text-left ${
                    active
                      ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <ProfileIcon
                    type={p.id}
                    className={`w-4 h-4 shrink-0 ${active ? 'text-teal-700' : 'text-slate-400'}`}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Column: Calculator + Reference Table */}
        <main className="lg:col-span-6 space-y-5">
          {/* Calculator Card */}
          <section className={mobileTab !== 'calc' ? 'hidden lg:block' : 'block'}>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Profile Header & Subtypes */}
              <div className="p-4 sm:p-5 border-b border-slate-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                      Калькулятор: {profile.name}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{profile.description}</p>
                  </div>
                </div>

                {profile.subtypes.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {profile.subtypes.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSelectSubtype(sub.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          subtype.id === sub.id
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}

                {/* Mode Switcher */}
                <div className="mt-4 grid grid-cols-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setMode('size')}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition ${
                      mode === 'size'
                        ? 'bg-white text-teal-800 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    По размеру
                  </button>
                  <button
                    type="button"
                    disabled={availableStandards.length === 0}
                    onClick={() => setMode('standard')}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed ${
                      mode === 'standard'
                        ? 'bg-white text-teal-800 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    По ГОСТ / ТУ {availableStandards.length > 0 && `(${availableStandards.length})`}
                  </button>
                </div>
              </div>

              {/* Inputs + Diagram Grid */}
              <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                {/* Left Inputs */}
                <div className="sm:col-span-7 space-y-3.5">
                  {/* Metal & Grade */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Металл
                      </label>
                      <select
                        value={metalId}
                        onChange={(e) => handleSelectMetal(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      >
                        {METALS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Плотность, кг/м³
                      </label>
                      <input
                        type="number"
                        min="100"
                        step="1"
                        value={customRo}
                        onChange={(e) => setCustomRo(parseFloat(e.target.value) || 0)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      />
                    </div>
                  </div>

                  {metal.grades.length > 1 && (
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Марка сплава
                      </label>
                      <select
                        value={gradeId}
                        onChange={(e) => handleSelectGrade(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      >
                        {metal.grades.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.name} ({g.ro} кг/м³)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {mode === 'size' ? (
                    <div className="space-y-3">
                      {profile.popularSizes && profileType === 'rebar' && (
                        <div>
                          <div className="text-[11px] font-medium text-slate-500 mb-1.5">
                            Популярные диаметры (мм):
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {profile.popularSizes.map((sz) => {
                              const num = Number(sz);
                              const isCurrent = measurements.d === num;
                              return (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() => {
                                    setMeasurements({ d: num });
                                    setActiveMatchId('auto');
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono transition ${
                                    isCurrent
                                      ? 'bg-teal-700 text-white'
                                      : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800'
                                  }`}
                                >
                                  Ø{sz}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {subtype.measurements.map((mDef) => (
                          <div key={mDef.key}>
                            <label className="block text-xs font-medium text-slate-600 mb-1">
                              {mDef.label}
                            </label>
                            <div className="relative">
                              <input
                                type="number"
                                min="0"
                                step="any"
                                value={measurements[mDef.key] ?? ''}
                                placeholder={mDef.placeholder}
                                onChange={(e) => {
                                  const v = parseFloat(e.target.value);
                                  setMeasurements((prev) => ({
                                    ...prev,
                                    [mDef.key]: Number.isFinite(v) ? v : undefined,
                                  }));
                                  setActiveMatchId('auto');
                                }}
                                className="w-full rounded-xl border border-slate-200 pl-3 pr-10 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                                {mDef.unit}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                          Стандарт (ГОСТ / ТУ)
                        </label>
                        <select
                          value={selectedStandardId}
                          onChange={(e) => {
                            const nextStd = e.target.value;
                            setSelectedStandardId(nextStd);
                            const specs = getSpecsForStandard(nextStd);
                            if (specs[0]) {
                              setSelectedSpecId(specs[0].id);
                              setMeasurements(specs[0].measurements);
                            }
                          }}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                        >
                          {availableStandards.map((st) => (
                            <option key={st.id} value={st.id}>
                              {st.name} — {st.description}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                          Типоразмер из справочника
                        </label>
                        <select
                          value={selectedSpecId}
                          onChange={(e) => {
                            const nextId = e.target.value;
                            setSelectedSpecId(nextId);
                            const found = specsForSelectedStd.find((s) => s.id === nextId);
                            if (found) setMeasurements(found.measurements);
                          }}
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                        >
                          {specsForSelectedStd.map((sp) => (
                            <option key={sp.id} value={sp.id}>
                              {sp.name} ({sp.weight.toFixed(3)} кг/м)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Diagram & 1m Weight Card */}
                <div className="sm:col-span-5 flex flex-col items-center justify-between gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <ProfileDiagram type={profileType} subtype={subtype.id} />

                  <div className="w-full bg-white rounded-xl p-3 border border-teal-100 shadow-xs text-center">
                    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                      Вес 1 погонного метра
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        weightPerMeter > 0 && copyValue('w1m', weightPerMeter.toFixed(3))
                      }
                      title="Нажмите, чтобы скопировать"
                      className="mt-1 inline-flex items-center justify-center gap-1.5 text-2xl font-bold text-teal-800 font-mono hover:text-teal-600 transition"
                    >
                      <span>{weightPerMeter > 0 ? `${weightPerMeter.toFixed(3)} кг` : '—'}</span>
                      {weightPerMeter > 0 &&
                        (copiedKey === 'w1m' ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-300" />
                        ))}
                    </button>
                    {weightPerMeter > 0 && (
                      <div className="text-xs text-slate-500 mt-0.5 font-mono">
                        {formatNum(1000 / weightPerMeter, 1)} м в 1 тонне
                      </div>
                    )}
                  </div>

                  {/* Matching GOST vs Formula switcher in 'size' mode */}
                  {mode === 'size' && matchingSpecs.length > 0 && (
                    <div className="w-full space-y-1">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold text-center">
                        Источник массы
                      </div>
                      <div className="flex flex-wrap justify-center gap-1">
                        {matchingSpecs.map((ms) => {
                          const isSelected = activeSpec?.id === ms.id;
                          return (
                            <button
                              key={ms.id}
                              type="button"
                              onClick={() => setActiveMatchId(ms.id)}
                              className={`px-2 py-1 rounded-md text-[11px] font-medium transition ${
                                isSelected
                                  ? 'bg-teal-700 text-white'
                                  : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-400'
                              }`}
                            >
                              {ms.standardName}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => setActiveMatchId('formula')}
                          className={`px-2 py-1 rounded-md text-[11px] font-medium transition ${
                            activeSpec === null
                              ? 'bg-teal-700 text-white'
                              : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-400'
                          }`}
                        >
                          По формуле
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity & Price Section */}
              <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Длина проката
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={lengthStr}
                        onChange={(e) => setLengthStr(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-3 pr-8 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                        м
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Общий вес
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={weightStr}
                        onChange={(e) => setWeightStr(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-3 pr-9 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                        кг
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Цена за 1 м
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        value={pricePerMeterStr}
                        onChange={(e) => setPricePerMeterStr(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-3 pr-7 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                        ₽
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Цена за 1 т
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        value={pricePerTonStr}
                        onChange={(e) => setPricePerTonStr(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-3 pr-7 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                        ₽
                      </span>
                    </div>
                  </div>
                </div>

                {/* Calculated Output Rows */}
                <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                  {[
                    {
                      key: 'tw',
                      label: `Общий вес ${lengthVal || 0} м проката`,
                      value:
                        totalWeightFromLength > 0
                          ? `${formatNum(totalWeightFromLength, 3)} кг (${formatNum(totalWeightFromLength / 1000, 4)} т)`
                          : '—',
                      raw: totalWeightFromLength > 0 ? totalWeightFromLength.toFixed(3) : '',
                    },
                    {
                      key: 'tl',
                      label: `Общая длина весом ${weightVal || 0} кг`,
                      value:
                        totalLengthFromWeight > 0
                          ? `${formatNum(totalLengthFromWeight, 2)} м`
                          : '—',
                      raw: totalLengthFromWeight > 0 ? totalLengthFromWeight.toFixed(2) : '',
                    },
                    {
                      key: 'pt',
                      label: `Стоимость тонны при цене ${pricePerMeterVal || '…'} ₽/м`,
                      value:
                        pricePerTonFromMeter > 0
                          ? `${formatNum(pricePerTonFromMeter, 2)} ₽`
                          : '—',
                      raw: pricePerTonFromMeter > 0 ? pricePerTonFromMeter.toFixed(2) : '',
                    },
                    {
                      key: 'pm',
                      label: `Цена метра при стоимости тонны ${pricePerTonVal || '…'} ₽`,
                      value:
                        pricePerMeterFromTon > 0
                          ? `${formatNum(pricePerMeterFromTon, 2)} ₽`
                          : '—',
                      raw: pricePerMeterFromTon > 0 ? pricePerMeterFromTon.toFixed(2) : '',
                    },
                    ...(totalCostForLength > 0
                      ? [
                          {
                            key: 'tc',
                            label: `Стоимость партии (${lengthVal} м)`,
                            value: `${formatNum(totalCostForLength, 2)} ₽`,
                            raw: totalCostForLength.toFixed(2),
                            highlight: true,
                          },
                        ]
                      : []),
                  ].map((row) => (
                    <div
                      key={row.key}
                      onClick={() => row.raw && copyValue(row.key, row.raw)}
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-2 text-sm ${
                        row.raw ? 'cursor-pointer hover:bg-teal-50/50' : ''
                      } ${row.highlight ? 'bg-teal-50/60 font-semibold' : ''}`}
                    >
                      <span className="text-slate-600 text-xs sm:text-sm">{row.label}</span>
                      <span className="font-mono font-semibold text-slate-900 flex items-center gap-1.5 shrink-0">
                        <span className={row.highlight ? 'text-teal-800' : ''}>{row.value}</span>
                        {row.raw &&
                          (copiedKey === row.key ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-300" />
                          ))}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Add to Estimate Button */}
                <button
                  type="button"
                  disabled={weightPerMeter <= 0 || lengthVal <= 0}
                  onClick={handleAddToEstimate}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-teal-700 hover:bg-teal-800 active:scale-[0.99] text-white shadow-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Добавлено в смету!</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>
                        Добавить в смету ({lengthVal || 0} м ·{' '}
                        {totalWeightFromLength > 0 ? `${formatNum(totalWeightFromLength, 2)} кг` : '0 кг'})
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Reference Table Section */}
          <section className={mobileTab !== 'tables' ? 'hidden lg:block' : 'block'}>
            <ReferenceTable
              profileType={profileType}
              subtype={subtype.id}
              onSelectSpec={handleSelectFromTable}
            />
          </section>
        </main>

        {/* Right Column: Estimate / Specification */}
        <aside
          className={`lg:col-span-4 lg:sticky lg:top-20 ${
            mobileTab !== 'estimate' ? 'hidden lg:block' : 'block'
          }`}
        >
          <EstimatePanel
            items={estimateItems}
            onRemove={handleRemoveEstimateItem}
            onUpdateLength={handleUpdateEstimateLength}
            onClear={() => setEstimateItems([])}
          />
        </aside>
      </div>

      {/* Mobile Bottom Tab Bar (Android friendly) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_12px_rgba(15,23,42,0.05)]">
        <button
          type="button"
          onClick={() => setMobileTab('calc')}
          className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl text-xs font-medium transition ${
            mobileTab === 'calc' ? 'text-teal-700' : 'text-slate-500'
          }`}
        >
          <Calculator className="w-5 h-5" />
          <span>Калькулятор</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab('tables')}
          className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl text-xs font-medium transition ${
            mobileTab === 'tables' ? 'text-teal-700' : 'text-slate-500'
          }`}
        >
          <Table2 className="w-5 h-5" />
          <span>Таблицы ГОСТ</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab('estimate')}
          className={`relative flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl text-xs font-medium transition ${
            mobileTab === 'estimate' ? 'text-teal-700' : 'text-slate-500'
          }`}
        >
          <div className="relative">
            <FileSpreadsheet className="w-5 h-5" />
            {estimateItems.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-teal-700 text-white text-[10px] font-bold flex items-center justify-center">
                {estimateItems.length}
              </span>
            )}
          </div>
          <span>Смета</span>
        </button>
      </nav>
    </div>
  );
}
