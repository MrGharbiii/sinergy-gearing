export type Language = 'en' | 'zh' | 'fr' | 'ar' | 'ru';

export type GearboxSeries = 'planetary' | 'helical' | 'bevel' | 'worm' | 'crane';

export interface GearboxModel {
  id: string;
  name: string;
  series: GearboxSeries;
  nominalTorqueNm: number;
  maxTorqueNm: number;
  minRatio: number;
  maxRatio: number;
  inputPowerKwRange: string;
  shaftDiameterMm: number;
  shaftKeywayMm: string;
  flangeDiameterMm: number;
  totalLengthMm: number;
  housingWidthMm: number;
  housingHeightMm: number;
  centerDistanceMm: number;
  weightKg: number;
  efficiencyPercent: number;
  lubrication: string;
  mountingPositions: string[];
  imageUrl: string;
  cadType: 'inline_planetary' | 'right_angle' | 'parallel_shaft' | 'worm_unit';
  certifications: string[];
}

export interface TranslationDictionary {
  brandSubtitle: string;
  nav: {
    lookupTool: string;
    products: string;
    specs: string;
    contact: string;
    quoteBtn: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaLookup: string;
    ctaCatalog: string;
    stats: {
      torque: string;
      torqueLabel: string;
      efficiency: string;
      efficiencyLabel: string;
      global: string;
      globalLabel: string;
      iso: string;
      isoLabel: string;
    };
  };
  lookup: {
    title: string;
    subtitle: string;
    filterSeries: string;
    allSeries: string;
    filterMinTorque: string;
    filterMaxRatio: string;
    filterShaftDia: string;
    searchPlaceholder: string;
    unitSystem: string;
    metric: string;
    imperial: string;
    resultsCount: string;
    table: {
      model: string;
      series: string;
      torque: string;
      ratio: string;
      shaftDia: string;
      length: string;
      flange: string;
      weight: string;
      cadBlueprint: string;
      action: string;
    };
    noResults: string;
    resetFilters: string;
    viewSpecs: string;
  };
  cadModal: {
    title: string;
    subtitle: string;
    dimsLabel: string;
    shaftSpec: string;
    housingSpec: string;
    flangeSpec: string;
    metallurgy: string;
    metallurgyVal: string;
    exportPdf: string;
    requestStep: string;
    close: string;
    schematicNote: string;
  };
  showcase: {
    title: string;
    subtitle: string;
    seriesNames: Record<GearboxSeries, string>;
    seriesDesc: Record<GearboxSeries, string>;
    featuresLabel: string;
  };
  engineering: {
    title: string;
    subtitle: string;
    standards: {
      title: string;
      desc: string;
    }[];
  };
  quote: {
    title: string;
    subtitle: string;
    formName: string;
    formEmail: string;
    formCompany: string;
    formCountry: string;
    formSeries: string;
    formTorqueReq: string;
    formMessage: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
  footer: {
    desc: string;
    rights: string;
    headquarters: string;
  };
}
