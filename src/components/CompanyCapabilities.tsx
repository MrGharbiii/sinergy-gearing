import React from 'react';
import { TranslationDictionary } from '../types';
import { Building2, Compass, CircleDollarSign, Landmark, CheckCircle, FlameKindling, Hammer, ShieldAlert } from 'lucide-react';

interface CompanyCapabilitiesProps {
  t: TranslationDictionary;
}

export const CompanyCapabilities: React.FC<CompanyCapabilitiesProps> = ({ t }) => {
  // Let's detect English or Chinese to render custom lists for the equipment or keep it multilingual
  // Let's create localized lists or use t keys. To keep code clean and robust, we can map the exact list provided in Chinese & English!
  const isZh = t.lookup.title.includes('硬齿面');

  const industries = isZh 
    ? ["冶金机械设备", "环保造纸机械", "水泥矿山机械", "有色金属传动", "风力发电机组", "火力发电装备", "工业往复式压缩机"]
    : ["Metallurgical Equipment", "Environmental Papermaking", "Cement & Mining Machinery", "Non-Ferrous Metallurgy", "Wind Power Generation", "Thermal Power Generation", "Industrial Compressors"];

  const coreStrengths = isZh 
    ? [
        { label: "设计测绘研发", desc: "拥有成熟严谨的工业减速机正向设计及逆向精密测绘测算优化能力。" },
        { label: "硬齿面磨削", desc: "采用进口高硬度重载硬齿面工艺，抗冲击、寿命长，齿面接触精度极高。" },
        { label: "全流程自主制造", desc: "独立完成从产品测绘设计、精密机加工、齿部切削、热处理、组装到最终载荷测试的闭环全流程。" }
      ]
    : [
        { label: "R&D & Mapping Design", desc: "Mature and rigorous forward gearbox engineering and reverse engineering precision mapping." },
        { label: "Hardened Tooth Grinding", desc: "Case-hardened precision tooth-face grinding to endure massive shock loads with near-zero transmission loss." },
        { label: "Vertical Integration", desc: "Completing all processes locally in Nanjing: from design, machining, heat treatment, and assembly to final loading trials." }
      ];

  return (
    <section id="capabilities-section" className="py-20 md:py-28 bg-[#F7F8FA] text-[#0B2545] border-b border-slate-200 relative overflow-hidden">
      {/* Visual background cues */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0B2545_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8630A]/10 border border-[#E8630A]/30 text-[#E8630A] px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#E8630A]" />
            <span>{isZh ? "关于熙能机与生产基地" : "ABOUT SINERGY GEARS & FACILITY"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2545]">
            {isZh ? "六朝古都的重型工业传承" : "Heavy Industrial Heritage in China's Ancient Capital"}
          </h2>
          <p className="text-[#4A5568] mt-4 text-base sm:text-lg leading-relaxed">
            {isZh 
              ? "南京熙能机齿轮科技有限公司，坐落于江苏省南京市溧水开发区，地处秦淮河源头。注册资本达4420万元人民币，专攻大中型硬齿面非标工业减速箱的研制与维护。"
              : "Nanjing Sinergy Gearing Technology Company Ltd., located in Lishui District, Nanjing City, Jiangsu Province, at the source of the Qinhuai River, possesses a registered capital of ¥44.2 million. We specialize in precision industrial gearbox manufacturing, mapping, and repair."
            }
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Key Stats & Heritage (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Heritage card */}
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 flex items-start gap-4 flex-1">
              <div className="p-3 bg-[#E8630A]/10 text-[#E8630A] rounded-xl">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0B2545] mb-2">
                  {isZh ? "秦淮源头 • 六朝古都" : "Qinhuai Source • Ancient Capital"}
                </h4>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {isZh 
                    ? "地处南京市溧水区，将千年古都的工匠精神融入到每一台重型减速机齿轮的精微加工之中。周边工业供应链极其完备，确保物料及热处理反应极速。"
                    : "Located in Nanjing City, integrating ancient Chinese craftsmanship with severe-duty mechanical precision. Excellent local logistics and metal thermal-treatment supply chains ensure fast-track production."
                  }
                </p>
              </div>
            </div>

            {/* Financial scale card */}
            <div className="bg-gradient-to-br from-white to-[#F7F8FA] p-6 rounded-2xl border-2 border-[#E8630A]/20 flex items-start gap-4">
              <div className="p-3 bg-[#E8630A]/10 text-[#E8630A] rounded-xl">
                <CircleDollarSign className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0B2545] mb-2">
                  {isZh ? "资本实力与制造信用" : "Financial Scale & Integrity"}
                </h4>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {isZh 
                    ? "注册资本 4420 万人民币，证明了公司对重型传动重资产投入的实力，代表了我们在长周期非标订单交付中的财务稳定性与绝对信用。"
                    : "A registered capital of ¥44.2 million indicates deep capital commitment to industrial-grade infrastructure and heavy CNC tool investments, securing high stability for multi-unit projects."
                  }
                </p>
              </div>
            </div>

            {/* Core manufacturing capabilities */}
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#4A5568] font-bold">
                {isZh ? "齿轮传动核心优势" : "GEAR TRANSMISSION VALUES"}
              </h4>
              <div className="space-y-4">
                {coreStrengths.map((str, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-[#E8630A] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-sm font-bold text-[#0B2545] block">{str.label}</span>
                      <span className="text-xs text-[#4A5568] block mt-0.5">{str.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Industrial Applications & Machinery (7 columns) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Industry Applications Card */}
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200">
              <h4 className="text-sm font-mono uppercase text-[#E8630A] font-bold mb-4 flex items-center gap-2">
                <FlameKindling className="w-4 h-4" />
                {isZh ? "产品重点服务工业领域" : "CORE TARGET HEAVY INDUSTRIES"}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {industries.map((ind, idx) => (
                  <span 
                    key={idx} 
                    className="bg-[#F7F8FA] border-2 border-slate-200 hover:border-[#E8630A] text-[#0B2545] text-xs px-3.5 py-2 rounded-xl transition-all font-semibold shadow-sm flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8630A]"></span>
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            {/* Complete Machinery Breakdown (Beautiful layout) */}
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-mono uppercase text-[#E8630A] font-bold border-b-2 border-slate-200 pb-2 mb-4 flex items-center gap-2">
                  <Hammer className="w-4 h-4" />
                  {isZh ? "高精密德国与国外进口设备集群" : "HIGH-PRECISION IMPORTED MACHINERY FLEET"}
                </h4>
                
                <p className="text-xs text-[#4A5568] leading-relaxed mb-4">
                  {isZh 
                    ? "我们拥有能够满足大型复杂齿轮箱极限制造要求的机加工及精密量仪设备群，可实现从产品毛坯精密热处理加工、硬齿面高效成形磨削到全尺寸探伤的全流程工艺掌控："
                    : "Our state-of-the-art tooling suite enables extreme machining and testing tolerances, ensuring severe-duty performance for non-standard industrial gear units:"
                  }
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-[#F7F8FA] p-3 rounded-xl border-2 border-slate-200">
                    <span className="text-[#E8630A] font-mono font-bold block mb-1">
                      {isZh ? "■ 精密齿部磨齿机群" : "■ Gear Grinding Suite"}
                    </span>
                    <ul className="space-y-1 text-[#0B2545] list-disc list-inside">
                      <li>Rapid 2000 & 2500</li>
                      <li>ZPI25 & Rapid 1250XL</li>
                      <li>ZE1200</li>
                      <li>Klingelnberg C100U</li>
                    </ul>
                  </div>

                  <div className="bg-[#F7F8FA] p-3 rounded-xl border-2 border-slate-200">
                    <span className="text-[#E8630A] font-mono font-bold block mb-1">
                      {isZh ? "■ 重型车铣切削设备" : "■ Heavy Milling & Lathes"}
                    </span>
                    <ul className="space-y-1 text-[#0B2545] list-disc list-inside">
                      <li>CW61160 Heavy Lathe</li>
                      <li>CNC Gantry Machining</li>
                      <li>CNC Vertical Lathes</li>
                      <li>HF2000 & P2800 Hobbers</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quality Testing Callout */}
              <div className="mt-6 pt-4 border-t-2 border-slate-200 flex items-center gap-3 bg-[#0B2545]/5 p-3 rounded-xl border border-[#0B2545]/10">
                <Compass className="w-5 h-5 text-[#E8630A] flex-shrink-0" />
                <p className="text-xs text-[#0B2545]">
                  <strong>{isZh ? "高精度探伤保证：" : "NDT Metrology:"}</strong>{' '}
                  {isZh 
                    ? "拥有进口超声波探伤仪、进口大型三坐标齿轮精密检测仪及精密检测仪器，对每一个出厂齿轮齿面进行全面质检，决不带瑕疵交付。"
                    : "Imported ultrasonic non-destructive flaw detectors and large-scale three-coordinate gear precision testing instruments verify that 100% of tooth contours meet standards."
                  }
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
