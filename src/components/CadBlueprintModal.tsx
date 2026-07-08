import React from 'react';
import { GearboxModel, TranslationDictionary } from '../types';
import { X, Download, FileText, CheckCircle2, Cpu, Ruler } from 'lucide-react';

interface CadBlueprintModalProps {
  model: GearboxModel | null;
  onClose: () => void;
  t: TranslationDictionary;
  unitSystem: 'metric' | 'imperial';
}

export const CadBlueprintModal: React.FC<CadBlueprintModalProps> = ({
  model,
  onClose,
  t,
  unitSystem
}) => {
  const [downloadState, setDownloadState] = React.useState<'idle' | 'loading' | 'success'>('idle');
  const [stepState, setStepState] = React.useState<'idle' | 'loading' | 'success'>('idle');

  if (!model) return null;

  // Conversion helper
  const conv = (mmVal: number) => {
    return unitSystem === 'metric' ? `${mmVal} mm` : `${(mmVal / 25.4).toFixed(2)} in`;
  };

  const triggerDownload = (type: 'pdf' | 'step') => {
    if (type === 'pdf') {
      setDownloadState('loading');
      setTimeout(() => {
        setDownloadState('success');
        setTimeout(() => setDownloadState('idle'), 3000);
      }, 1200);
    } else {
      setStepState('loading');
      setTimeout(() => {
        setStepState('success');
        setTimeout(() => setStepState('idle'), 3000);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border-2 border-orange-500/50 rounded-2xl shadow-2xl overflow-hidden text-slate-100 my-8">
        
        {/* Modal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500/20 text-orange-400 p-2 rounded-lg">
              <Ruler className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-mono text-white tracking-wide">{model.id}</h3>
                <span className="bg-slate-800 text-orange-400 text-xs font-mono px-2 py-0.5 rounded uppercase font-semibold">
                  {model.series} Series
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{model.name}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label={t.cadModal.close}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body: Blueprint Schematic & Specs Grid */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive 2D Engineering CAD SVG Schematic */}
          <div className="lg:col-span-7 bg-slate-950 p-6 rounded-xl border border-slate-800 shadow-inner flex flex-col items-center justify-center relative">
            <div className="w-full text-center mb-2">
              <span className="text-xs font-mono tracking-widest uppercase text-orange-400 font-semibold block">
                {t.cadModal.title} — {model.id}
              </span>
              <span className="text-[11px] text-slate-500 block">{t.cadModal.subtitle}</span>
            </div>

            {/* SVG Dimensional Drawing Representation */}
            <div className="w-full max-w-md py-6 my-2">
              <svg viewBox="0 0 500 320" className="w-full h-auto text-orange-400 drop-shadow-[0_0_12px_rgba(249,115,22,0.15)]">
                {/* Outer Dimension Envelope Box */}
                <rect x="40" y="40" width="340" height="220" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.3" />
                
                {/* Main Gearbox Housing */}
                <rect x="100" y="80" width="180" height="140" rx="6" fill="#1e293b" stroke="currentColor" strokeWidth="3" />
                <line x1="100" y1="120" x2="280" y2="120" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                <line x1="100" y1="180" x2="280" y2="180" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                
                {/* Mounting Flange */}
                <rect x="80" y="60" width="20" height="180" rx="2" fill="#334155" stroke="currentColor" strokeWidth="2" />
                <circle cx="90" cy="75" r="4" fill="#f97316" />
                <circle cx="90" cy="225" r="4" fill="#f97316" />

                {/* Output Shaft */}
                <rect x="20" y="130" width="60" height="40" fill="#64748b" stroke="currentColor" strokeWidth="2.5" />
                {/* Keyway */}
                <rect x="30" y="130" width="35" height="6" fill="#f97316" />

                {/* Rear Motor Mounting Interface */}
                <path d="M 280 95 L 320 80 L 320 220 L 280 205 Z" fill="#334155" stroke="currentColor" strokeWidth="2" />

                {/* Dimension Arrows & Callouts */}
                {/* Total Length L1 */}
                <line x1="20" y1="280" x2="320" y2="280" stroke="#f97316" strokeWidth="1.5" />
                <polygon points="20,280 30,276 30,284" fill="#f97316" />
                <polygon points="320,280 310,276 310,284" fill="#f97316" />
                <line x1="20" y1="175" x2="20" y2="290" stroke="#f97316" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="320" y1="220" x2="320" y2="290" stroke="#f97316" strokeWidth="0.8" strokeDasharray="3 3" />
                <text x="170" y="305" fill="#f97316" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  L1 = {conv(model.totalLengthMm)}
                </text>

                {/* Flange Dia M */}
                <line x1="350" y1="60" x2="350" y2="240" stroke="#38bdf8" strokeWidth="1.5" />
                <polygon points="350,60 346,70 354,70" fill="#38bdf8" />
                <polygon points="350,240 346,230 354,230" fill="#38bdf8" />
                <line x1="100" y1="60" x2="360" y2="60" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="100" y1="240" x2="360" y2="240" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="3 3" />
                <text x="365" y="155" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  Ø Flange = {conv(model.flangeDiameterMm)}
                </text>

                {/* Shaft Dia */}
                <text x="50" y="120" fill="#e2e8f0" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  Ø {conv(model.shaftDiameterMm)}
                </text>
              </svg>
            </div>

            <p className="text-[11px] text-slate-400 italic mt-2 text-center">
              {t.cadModal.schematicNote}
            </p>
          </div>

          {/* Right Column: Exact Mechanical Specs & Metallurgy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
              <h4 className="text-sm font-mono uppercase text-orange-400 font-bold border-b border-slate-800 pb-2 mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                {t.cadModal.dimsLabel}
              </h4>

              <dl className="space-y-3 text-sm font-mono">
                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <dt className="text-slate-400">{t.cadModal.shaftSpec}:</dt>
                  <dd className="text-white font-bold">Ø {conv(model.shaftDiameterMm)} ({model.shaftKeywayMm})</dd>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <dt className="text-slate-400">{t.cadModal.housingSpec}:</dt>
                  <dd className="text-white font-bold">{conv(model.housingWidthMm)} × {conv(model.housingHeightMm)}</dd>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <dt className="text-slate-400">{t.cadModal.flangeSpec}:</dt>
                  <dd className="text-white font-bold">Ø {conv(model.flangeDiameterMm)}</dd>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <dt className="text-slate-400">Nominal Torque:</dt>
                  <dd className="text-orange-400 font-bold">{model.nominalTorqueNm.toLocaleString()} Nm</dd>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <dt className="text-slate-400">Unit Weight:</dt>
                  <dd className="text-white font-bold">{model.weightKg} kg / {(model.weightKg * 2.20462).toFixed(0)} lbs</dd>
                </div>

                <div className="flex justify-between py-1.5">
                  <dt className="text-slate-400">Lubrication:</dt>
                  <dd className="text-slate-300 text-xs text-right max-w-[180px]">{model.lubrication}</dd>
                </div>
              </dl>
            </div>

            {/* Metallurgy Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-xl border border-orange-500/30">
              <span className="text-xs font-mono text-orange-400 uppercase font-bold block mb-1">
                {t.cadModal.metallurgy}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.cadModal.metallurgyVal}
              </p>
            </div>

            {/* Download Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => triggerDownload('pdf')}
                disabled={downloadState !== 'idle'}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-700 text-slate-950 font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/20 cursor-pointer"
              >
                {downloadState === 'loading' ? (
                  <span className="animate-pulse">Generating PDF Blueprint...</span>
                ) : downloadState === 'success' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-slate-950" />
                    <span>PDF Downloaded!</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    <span>{t.cadModal.exportPdf}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => triggerDownload('step')}
                disabled={stepState !== 'idle'}
                className="w-full bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl text-sm border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {stepState === 'loading' ? (
                  <span className="animate-pulse">Packaging 3D STEP Assembly...</span>
                ) : stepState === 'success' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">STEP CAD Sent to Downloads</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-orange-400" />
                    <span>{t.cadModal.requestStep}</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
