import React from 'react';
import { GearboxModel, TranslationDictionary } from '../types';
import { GEARBOX_CATALOG } from '../data/gearboxes';
import { CadBlueprintModal } from './CadBlueprintModal';
import { Search, Filter, RotateCcw, FileCode2, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface DimensionLookupToolProps {
  t: TranslationDictionary;
}

export const DimensionLookupTool: React.FC<DimensionLookupToolProps> = ({ t }) => {
  const [selectedSeries, setSelectedSeries] = React.useState<string>('all');
  const [minTorqueFilter, setMinTorqueFilter] = React.useState<number>(0);
  const [maxRatioFilter, setMaxRatioFilter] = React.useState<number>(1000);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [unitSystem, setUnitSystem] = React.useState<'metric' | 'imperial'>('metric');
  
  // CAD Modal state
  const [activeCadModel, setActiveCadModel] = React.useState<GearboxModel | null>(null);

  // Sorting
  const [sortField, setSortField] = React.useState<'torque' | 'weight' | 'shaft'>('torque');
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('desc');

  // Filter logic
  const filteredModels = React.useMemo(() => {
    return GEARBOX_CATALOG.filter((item) => {
      const matchSeries = selectedSeries === 'all' || item.series === selectedSeries;
      const matchTorque = item.nominalTorqueNm >= minTorqueFilter;
      const matchRatio = item.maxRatio <= maxRatioFilter || maxRatioFilter === 1000;
      const matchSearch = item.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSeries && matchTorque && matchRatio && matchSearch;
    }).sort((a, b) => {
      let valA = a.nominalTorqueNm;
      let valB = b.nominalTorqueNm;
      if (sortField === 'weight') {
        valA = a.weightKg;
        valB = b.weightKg;
      } else if (sortField === 'shaft') {
        valA = a.shaftDiameterMm;
        valB = b.shaftDiameterMm;
      }
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });
  }, [selectedSeries, minTorqueFilter, maxRatioFilter, searchQuery, sortField, sortDir]);

  // Unit conversion helpers
  const fmtTorque = (nm: number) => {
    if (unitSystem === 'metric') return `${nm.toLocaleString()} Nm`;
    return `${(nm * 0.737562).toLocaleString(undefined, { maximumFractionDigits: 0 })} lb-ft`;
  };

  const fmtMm = (mm: number) => {
    if (unitSystem === 'metric') return `${mm} mm`;
    return `${(mm / 25.4).toFixed(2)}"`;
  };

  const fmtWeight = (kg: number) => {
    if (unitSystem === 'metric') return `${kg} kg`;
    return `${(kg * 2.20462).toFixed(0)} lbs`;
  };

  const toggleSort = (field: 'torque' | 'weight' | 'shaft') => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const resetFilters = () => {
    setSelectedSeries('all');
    setMinTorqueFilter(0);
    setMaxRatioFilter(1000);
    setSearchQuery('');
  };

  return (
    <section id="lookup-section" className="py-16 md:py-24 bg-white text-[#0B2545] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E8630A]/10 border border-[#E8630A]/30 text-[#E8630A] px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E8630A]" />
            <span>SINERGY GEARBOX SPECIFICATION MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2545]">
            {t.lookup.title}
          </h2>
          <p className="text-[#4A5568] mt-4 text-base sm:text-lg leading-relaxed">
            {t.lookup.subtitle}
          </p>
        </div>

        {/* Filter Control Dashboard Card */}
        <div className="bg-[#F7F8FA] p-6 rounded-2xl border-2 border-slate-200 shadow-lg mb-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Search Input */}
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#4A5568] font-semibold block">
                Model Search
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#4A5568]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.lookup.searchPlaceholder}
                  className="w-full bg-white border-2 border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#0B2545] placeholder-[#4A5568] focus:outline-none focus:border-[#E8630A] font-mono transition-colors"
                />
              </div>
            </div>

            {/* Series Dropdown */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#4A5568] font-semibold block">
                {t.lookup.filterSeries}
              </label>
              <div className="relative">
                <Filter className="w-4 h-4 absolute left-3.5 top-3.5 text-[#E8630A]" />
                <select
                  value={selectedSeries}
                  onChange={(e) => setSelectedSeries(e.target.value)}
                  className="w-full bg-white border-2 border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#0B2545] focus:outline-none focus:border-[#E8630A] appearance-none font-medium cursor-pointer"
                >
                  <option value="all">{t.lookup.allSeries}</option>
                  <option value="planetary">SG-P Planetary</option>
                  <option value="helical">SG-H Parallel Helical</option>
                  <option value="bevel">SG-B Right-Angle Bevel</option>
                  <option value="worm">SG-W Worm Reducer</option>
                  <option value="crane">SG-C Crane Hoist</option>
                </select>
              </div>
            </div>

            {/* Min Torque Slider */}
            <div className="md:col-span-3 space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#4A5568] font-semibold">{t.lookup.filterMinTorque}</span>
                <span className="text-[#E8630A] font-bold">{minTorqueFilter > 0 ? `≥ ${minTorqueFilter.toLocaleString()} Nm` : 'Any'}</span>
              </div>
              <input
                type="range"
                min="0"
                max="50000"
                step="2500"
                value={minTorqueFilter}
                onChange={(e) => setMinTorqueFilter(Number(e.target.value))}
                className="w-full h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-[#E8630A] mt-2"
              />
            </div>

            {/* Reset Button */}
            <div className="md:col-span-2">
              <button
                onClick={resetFilters}
                className="w-full bg-white hover:bg-[#F7F8FA] text-[#4A5568] font-medium py-2.5 px-4 rounded-xl text-sm border-2 border-[#0B2545]/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#4A5568]" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Unit Switcher & Result Counter bar */}
          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-300 gap-4">
            <div className="text-xs font-mono text-[#4A5568]">
              <span className="text-[#E8630A] font-bold text-sm">{filteredModels.length}</span> {t.lookup.resultsCount}
            </div>

            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border-2 border-slate-200">
              <span className="text-[11px] font-mono text-[#4A5568] uppercase px-2 font-semibold">{t.lookup.unitSystem}</span>
              <button
                onClick={() => setUnitSystem('metric')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  unitSystem === 'metric' ? 'bg-[#E8630A] text-white shadow' : 'text-[#4A5568] hover:text-[#0B2545]'
                }`}
              >
                {t.lookup.metric}
              </button>
              <button
                onClick={() => setUnitSystem('imperial')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  unitSystem === 'imperial' ? 'bg-[#E8630A] text-white shadow' : 'text-[#4A5568] hover:text-[#0B2545]'
                }`}
              >
                {t.lookup.imperial}
              </button>
            </div>
          </div>

        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8FA] border-b-2 border-slate-200 text-xs font-mono uppercase text-[#4A5568] tracking-wider">
                  <th className="py-4 px-6 font-semibold text-[#0B2545]">{t.lookup.table.model}</th>
                  <th className="py-4 px-4 font-semibold text-[#0B2545]">{t.lookup.table.series}</th>
                  <th className="py-4 px-4 font-semibold cursor-pointer hover:text-[#E8630A] transition-colors text-[#0B2545]" onClick={() => toggleSort('torque')}>
                    <div className="flex items-center gap-1">
                      <span>{t.lookup.table.torque}</span>
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#E8630A]" />
                    </div>
                  </th>
                  <th className="py-4 px-4 font-semibold text-[#0B2545]">{t.lookup.table.ratio}</th>
                  <th className="py-4 px-4 font-semibold cursor-pointer hover:text-[#E8630A] transition-colors text-[#0B2545]" onClick={() => toggleSort('shaft')}>
                    <div className="flex items-center gap-1">
                      <span>{t.lookup.table.shaftDia}</span>
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#4A5568]" />
                    </div>
                  </th>
                  <th className="py-4 px-4 font-semibold text-[#0B2545]">{t.lookup.table.length}</th>
                  <th className="py-4 px-4 font-semibold text-[#0B2545]">{t.lookup.table.flange}</th>
                  <th className="py-4 px-4 font-semibold cursor-pointer hover:text-[#E8630A] transition-colors text-[#0B2545]" onClick={() => toggleSort('weight')}>
                    <div className="flex items-center gap-1">
                      <span>{t.lookup.table.weight}</span>
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#4A5568]" />
                    </div>
                  </th>
                  <th className="py-4 px-6 text-right font-semibold text-[#0B2545]">{t.lookup.table.cadBlueprint}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm font-mono">
                {filteredModels.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-16 text-center text-[#4A5568] font-sans">
                      <p className="max-w-md mx-auto">{t.lookup.noResults}</p>
                      <button onClick={resetFilters} className="mt-4 text-[#E8630A] font-semibold hover:underline text-xs font-mono uppercase tracking-wider">
                        {t.lookup.resetFilters}
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredModels.map((row) => (
                    <tr key={row.id} className="hover:bg-[#F7F8FA] transition-colors group border-b border-slate-200">
                      <td className="py-4 px-6 font-bold text-[#0B2545] flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#E8630A] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span>{row.id}</span>
                      </td>
                      <td className="py-4 px-4 uppercase text-xs text-[#4A5568] font-semibold">
                        <span className="bg-slate-100 text-[#E8630A] px-2 py-0.5 rounded font-bold">
                          {row.series}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-bold text-[#E8630A]">
                        {fmtTorque(row.nominalTorqueNm)}
                      </td>
                      <td className="py-4 px-4 text-[#0B2545]">
                        {row.minRatio} - {row.maxRatio} : 1
                      </td>
                      <td className="py-4 px-4 text-[#0B2545] font-bold">
                        Ø {fmtMm(row.shaftDiameterMm)}
                      </td>
                      <td className="py-4 px-4 text-[#4A5568]">
                        {fmtMm(row.totalLengthMm)}
                      </td>
                      <td className="py-4 px-4 text-[#4A5568]">
                        Ø {fmtMm(row.flangeDiameterMm)}
                      </td>
                      <td className="py-4 px-4 text-[#4A5568]">
                        {fmtWeight(row.weightKg)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setActiveCadModel(row)}
                          className="bg-[#E8630A]/10 hover:bg-[#E8630A] text-[#E8630A] hover:text-white font-bold px-3.5 py-1.5 rounded-lg text-xs transition-all border-2 border-[#E8630A]/50 hover:border-[#E8630A] inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <FileCode2 className="w-3.5 h-3.5" />
                          <span>{t.lookup.viewSpecs}</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Embedded CAD Modal */}
      <CadBlueprintModal
        model={activeCadModel}
        onClose={() => setActiveCadModel(null)}
        t={t}
        unitSystem={unitSystem}
      />
    </section>
  );
};
