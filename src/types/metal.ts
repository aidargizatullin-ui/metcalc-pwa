export type ProfileType =
  | 'rebar'
  | 'pipe'
  | 'angle'
  | 'beam'
  | 'channel'
  | 'strip'
  | 'sheet'
  | 'square'
  | 'round';

export type MeasurementKey = 'd' | 'a' | 'b' | 's' | 'h' | 't';

export type Measurements = Partial<Record<MeasurementKey, number>>;

export interface MeasurementDef {
  key: MeasurementKey;
  label: string;
  shortLabel: string;
  unit: string;
  defaultValue: number;
  placeholder: string;
}

export interface SubtypeDef {
  id: string;
  name: string;
  measurements: MeasurementDef[];
  calculateWeightPerMeter: (m: Measurements, ro: number) => number;
}

export interface ProfileDef {
  id: ProfileType;
  name: string;
  shortName: string;
  description: string;
  defaultSubtype: string;
  subtypes: SubtypeDef[];
  popularSizes?: string[];
}

export interface MetalGrade {
  id: string;
  name: string;
  ro: number; // кг/м³
}

export interface MetalDef {
  id: string;
  name: string;
  defaultRo: number;
  grades: MetalGrade[];
}

export interface StandardSpec {
  id: string;
  standardId: string;
  standardName: string;
  type: ProfileType;
  subtype: string;
  name: string;
  measurements: Measurements;
  weight: number; // кг/м (теоретическая масса 1 п.м.)
  ro: number;
  periodicD?: number; // Номинальный диаметр периодического профиля (для арматуры)
}

export interface StandardDef {
  id: string;
  name: string;
  description: string;
  type: ProfileType;
  subtype: string;
  metal: string;
}

export interface EstimateItem {
  id: string;
  createdAt: number;
  profileType: ProfileType;
  profileName: string;
  subtypeName: string;
  metalName: string;
  gradeName: string;
  ro: number;
  sourceLabel: string; // "По формуле" или название ГОСТ/ТУ
  dimensionsLabel: string; // "Ø12 мм" или "40×40×2 мм"
  weightPerMeter: number; // кг/м
  length: number; // м
  totalWeight: number; // кг
  pricePerMeter?: number;
  pricePerTon?: number;
  totalPrice?: number;
}
