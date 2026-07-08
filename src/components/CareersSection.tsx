import React, { useState } from 'react';
import { TranslationDictionary } from '../types';
import { Briefcase, MapPin, Calendar, Clock, ArrowRight, FileText, CheckCircle2, UserCheck, Send } from 'lucide-react';

interface CareersSectionProps {
  t: TranslationDictionary;
}

interface JobPosition {
  id: string;
  title: string;
  titleZh: string;
  department: string;
  departmentZh: string;
  location: string;
  locationZh: string;
  salary: string;
  salaryZh: string;
  type: string;
  typeZh: string;
  description: string;
  descriptionZh: string;
  requirements: string[];
  requirementsZh: string[];
}

export const CareersSection: React.FC<CareersSectionProps> = ({ t }) => {
  const isZh = t.lookup.title.includes('硬齿面');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [applicantName, setApplicantName] = useState<string>('');
  const [applicantEmail, setApplicantEmail] = useState<string>('');
  const [applicantRole, setApplicantRole] = useState<string>('design-eng');

  const positions: JobPosition[] = [
    {
      id: "design-eng",
      title: "Senior Transmission & Gearbox Design Engineer",
      titleZh: "资深传动设计与减速箱研发工程师",
      department: "R&D Engineering Center",
      departmentZh: "研发设计中心",
      location: "Nanjing Headquarters, China",
      locationZh: "中国 • 南京总部",
      salary: "Competitive Annual Package + Project Bonus",
      salaryZh: "年薪 ¥25-45万 + 项目交付绩效提成",
      type: "Full-Time",
      typeZh: "全职",
      description: "Responsible for finite element analysis (FEA), sizing calculations of gears/shafts, and designing non-standard custom heavy-duty gearboxes to AGMA or ISO standards.",
      descriptionZh: "负责重载非标减速机、行星减速机或增速箱的齿轮传动比配置、疲劳寿命寿命计算（FEA），使用KISSsoft等专业软件进行应力与啮合修正设计，执行AGMA或ISO国际标准。",
      requirements: [
        "Master's or Ph.D. in Mechanical Design, Gears, or Mechanical Engineering.",
        "5+ years of designing industrial hardened-tooth gearboxes (above 100,000 Nm torque preferred).",
        "Proficient in 3D CAD modeling (SolidWorks/NX) and gearing simulation tools (KISSsoft/MASTA)."
      ],
      requirementsZh: [
        "机械设计制造及自动化、齿轮传动或力学等专业硕士或博士学历。",
        "5年以上大型硬齿面工业减速箱设计经验（有10万Nm扭矩以上重载设计经验者优先）。",
        "熟练掌握SolidWorks/NX等三维建模软件及KISSsoft/MASTA等齿轮轴承仿真分析工具。"
      ]
    },
    {
      id: "grind-operator",
      title: "Heavy-Duty CNC Gear Grinding Machinist (Klingelnberg)",
      titleZh: "重载数控磨齿机操作师 (克林贝格/格里森)",
      department: "Advanced Production & Manufacturing Facility",
      departmentZh: "智能精密智造分厂",
      location: "Jinhu Precision Base, China",
      locationZh: "中国 • 金湖精密基地",
      salary: "Top Industry Hourly + Double Overtime & Lodging",
      salaryZh: "月薪 ¥15,000 - 25,000 + 季度技能津贴",
      type: "Full-Time",
      typeZh: "全职",
      description: "Operating state-of-the-art Gleason and Klingelnberg gear profiling grinders to achieve DIN Class 5 grinding tolerances for massive industrial bevel and helical gears.",
      descriptionZh: "熟练操作格里森或克林贝格大型数控齿面磨床，负责重载大规格圆柱、斜齿轮或弧齿锥齿轮的磨削加工，严格控制磨齿精度达到DIN五级或以上国际指标。",
      requirements: [
        "Technical degree in CNC Manufacturing or Precision Machine Tool Operations.",
        "3+ years experience in high-precision gear grinding with independent setup abilities.",
        "Ability to read complex mechanical tolerances, coordinate drawings and calibrate precision micrometers."
      ],
      requirementsZh: [
        "数控技术、机械制造、机电一体化等专业中专及以上学历。",
        "3年以上大型成形砂轮磨齿机（如克林贝格等）实际操作维护经验，具备独立换轮与编程对刀能力。",
        "极强的识图能力，能熟练检测并消除齿形、齿向误差，会使用高精齿轮检测仪。"
      ]
    },
    {
      id: "global-field",
      title: "International Field Service & Maintenance Specialist",
      titleZh: "海外现场服务与特种大修技术专家",
      department: "Global After-Sales & Customer Engineering",
      departmentZh: "海外售后与工程支持部",
      location: "Nanjing HQ with Global Deployment",
      locationZh: "南京总部 + 全球矿山轧钢现场出差",
      salary: "High Daily Field Per-Diem + Expat Insurance",
      salaryZh: "优厚海外出差日津贴 + 商业意外险",
      type: "Full-Time",
      typeZh: "全职",
      description: "Lead on-site diagnostics, laser alignment mapping, gear-mesh inspection, and emergency gearbox repairs at heavy international customer plants (mines, cement mills, and steel plants).",
      descriptionZh: "负责海外（如印度、欧洲、南美等）大客户重载现场的减速机故障分析、大修、传动系激光对中调整、漏油及轴承烧毁等应急技术支持。",
      requirements: [
        "Bachelor in Mechanical Engineering or equivalent practical heavy industrial experience.",
        "Ability to communicate engineering concepts in conversational English.",
        "Experience in alignment, bearing shrink-fit, and tooth contact pattern diagnostics."
      ],
      requirementsZh: [
        "机械类相关专业，有扎实的减速箱整机装配或拆卸大修实操经验。",
        "具备英语口语沟通及工程英语邮件书写能力，能适应海外突发出差。",
        "精通大型对中激光仪、硬齿面接触斑点分析、轴承过盈装配工艺。"
      ]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (applicantName.trim() && applicantEmail.trim()) {
      setFormSubmitted(true);
    }
  };

  return (
    <section id="careers-section" className="py-20 md:py-28 bg-slate-950 text-white border-b border-slate-900 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5 text-orange-500" />
            <span>{isZh ? "人才智造 • 熙能行" : "JOIN THE TEAM • WE ARE HIRING"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {isZh ? "与顶尖工程师同行 • 驱动全球重工业" : "Build the Future of Mechanical Power Transmission"}
          </h2>
          <p className="text-slate-300 mt-4 text-sm sm:text-base leading-relaxed">
            {isZh 
              ? "在南京熙能Sinergy，我们始终坚信：卓越的产品源自卓越的人才。我们常年为南京溧水研发总部与金湖精密智能基地寻找资深传动设计大师、现场故障诊断专家，提供行业一流的薪酬福利、多层级技能津贴，以及与全球顶尖重工企业对话的机会。"
              : "At Nanjing Sinergy Gearing, we believe that premium gear units are only born from premium minds. Discover open career opportunities at our modern research hubs in Nanjing and advanced processing workshops in Jinhu."
            }
          </p>
        </div>

        {/* Career Positions & Quick Apply form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* List of positions (8 columns) */}
          <div className="lg:col-span-8 space-y-6">
            {positions.map((job) => (
              <div
                key={job.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 hover:border-orange-500/30 transition-all duration-300 shadow-xl"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      {isZh ? job.titleZh : job.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-500" />
                        {isZh ? job.locationZh : job.location}
                      </span>
                      <span className="text-slate-700">•</span>
                      <span className="text-orange-400 font-bold">
                        {isZh ? job.departmentZh : job.department}
                      </span>
                    </div>
                  </div>
                  <span className="bg-orange-500 text-slate-950 font-mono text-[10px] font-black uppercase px-2.5 py-1 rounded">
                    {isZh ? job.typeZh : job.type}
                  </span>
                </div>

                {/* Body details */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1 font-bold">
                      {isZh ? "岗位说明" : "ROLE OVERVIEW"}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {isZh ? job.descriptionZh : job.description}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2 font-bold">
                      {isZh ? "任职资格 / Requirements" : "QUALIFICATIONS & REQUIREMENTS"}
                    </span>
                    <ul className="space-y-1.5">
                      {(isZh ? job.requirementsZh : job.requirements).map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">
                      {isZh ? "薪资标准:" : "Compensation:"} <span className="text-slate-200 font-bold">{isZh ? job.salaryZh : job.salary}</span>
                    </span>
                    <button
                      onClick={() => {
                        setApplicantRole(job.id);
                        const form = document.getElementById('quick-apply-form');
                        if (form) form.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-orange-400 hover:text-white font-bold flex items-center gap-1.5 group cursor-pointer"
                    >
                      <span>{isZh ? "立即投递" : "Apply Now"}</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Quick application desk (4 columns) */}
          <div id="quick-apply-form" className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-yellow-500"></div>

            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-orange-500" />
              <span>{isZh ? "极速应聘通道" : "Quick Application Desk"}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              {isZh 
                ? "填写个人基本信息并选择心仪职位。我们的人力资源专家将在24小时内与您联系核对简历并安排面试。"
                : "Enter your contact details to express interest directly. Our HR specialist in Nanjing will reach out within 24 hours."
              }
            </p>

            {formSubmitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-bold text-white">
                  {isZh ? "简历及应聘登记成功！" : "Application Registered!"}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isZh 
                    ? `您好 ${applicantName}，您提交的“${positions.find(p=>p.id===applicantRole)?.titleZh}”意向已录入，我们的招聘专员会通过 ${applicantEmail} 尽快联系您。`
                    : `Hello ${applicantName}, your interest for the role has been successfully registered. We will contact you at ${applicantEmail} shortly.`
                  }
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setApplicantName('');
                  }}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs py-2 px-4 rounded-xl cursor-pointer"
                >
                  {isZh ? "重新登记" : "Register Another"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Full name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                    {isZh ? "姓名 / Full Name" : "YOUR FULL NAME"}
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder={isZh ? "例如: 张伟" : "e.g., John Miller"}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30"
                  />
                </div>

                {/* Email address */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                    {isZh ? "邮箱 / Email Address" : "EMAIL ADDRESS"}
                  </label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="e.g., name@company.com"
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30"
                  />
                </div>

                {/* Target role */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                    {isZh ? "意向岗位 / Target Role" : "TARGET ROLE"}
                  </label>
                  <select
                    value={applicantRole}
                    onChange={(e) => setApplicantRole(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30"
                  >
                    {positions.map((pos) => (
                      <option key={pos.id} value={pos.id} className="bg-slate-950 text-white">
                        {isZh ? pos.titleZh : pos.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* CV dropnote / Pitch */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                    {isZh ? "背景及工作经历简介" : "TELL US ABOUT YOUR EXPERTISE"}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={isZh ? "请简述您的主要精密机加工或传动设计大修经历..." : "Briefly outline your background and tools used..."}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 resize-none"
                  ></textarea>
                </div>

                {/* Send */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs uppercase font-mono tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-500/10 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isZh ? "提交应聘申请" : "Send Application"}</span>
                </button>

                <p className="text-[9px] text-center text-slate-500 font-mono pt-2">
                  {isZh 
                    ? "也可直接将简历发送至 hr@sinergygearing.com，标题请注明[姓名-应聘岗位]"
                    : "Or send your detailed resume directly to hr@sinergygearing.com"
                  }
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
