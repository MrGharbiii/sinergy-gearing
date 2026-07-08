import { TranslationDictionary, Language } from '../types';

export const LANGUAGE_NAMES: Record<Language, { native: string; flag: string }> = {
  en: { native: 'English', flag: '🇬🇧' },
  zh: { native: '中文', flag: '🇨🇳' },
  fr: { native: 'Français', flag: '🇫🇷' },
  ar: { native: 'العربية', flag: '🇦🇪' },
  ru: { native: 'Русский', flag: '🇷🇺' },
};

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandSubtitle: "Heavy-Duty Industrial Transmission Engineering • Nanjing",
    nav: {
      lookupTool: "Dimension Lookup",
      products: "Gearbox Series",
      specs: "Manufacturing Capability",
      contact: "Custom Quote",
      quoteBtn: "Engineer Consultation"
    },
    hero: {
      badge: "NANJING SINERGY GEARING TECHNOLOGY • SINERGY BRAND",
      title: "Rock-Solid Engineering. Heavy-Duty Transmission Power.",
      subtitle: "Nanjing Sinergy Gearing Technology Company Ltd. specializes in the R&D, design, mapping, optimization, non-standard custom manufacturing, maintenance, and spare parts of high-performance hardened-tooth industrial gearboxes.",
      ctaLookup: "Open Dimension Lookup Tool",
      ctaCatalog: "Explore Product Series",
      stats: {
        torque: "120,000+",
        torqueLabel: "Max Nominal Torque (Nm)",
        efficiency: "98.6%",
        efficiencyLabel: "Mechanical Efficiency",
        global: "¥44.2M",
        globalLabel: "Registered Capital",
        iso: "AGMA 12",
        isoLabel: "DIN 3990 Standards Applied"
      }
    },
    lookup: {
      title: "Custom Gearbox Dimension & CAD Spec Lookup",
      subtitle: "Filter by torque, ratio, and exact mechanical shaft dimensions. Designed for precision heavy-duty mechanical engineering matching.",
      filterSeries: "Gearbox Series",
      allSeries: "All Industrial Series",
      filterMinTorque: "Min Torque (Nm)",
      filterMaxRatio: "Max Gear Ratio (i)",
      filterShaftDia: "Shaft Ø (mm)",
      searchPlaceholder: "Search model designation (e.g. SG-P800)...",
      unitSystem: "Units:",
      metric: "Metric (mm / Nm)",
      imperial: "Imperial (in / lb-ft)",
      resultsCount: "gearbox configurations matching requirements",
      table: {
        model: "Model Designation",
        series: "Series Type",
        torque: "Nominal Torque",
        ratio: "Ratio Range (i)",
        shaftDia: "Output Shaft Ø",
        length: "Total Length (L1)",
        flange: "Flange Ø (M)",
        weight: "Unit Weight",
        cadBlueprint: "CAD & Blueprint",
        action: "Specs"
      },
      noResults: "No gearbox models match your exact dimensional filters. Our engineering team custom-machines gearboxes to specific tolerances.",
      resetFilters: "Reset Dimensional Filters",
      viewSpecs: "Blueprint"
    },
    cadModal: {
      title: "Technical Engineering Blueprint",
      subtitle: "Precision 2D dimensional schematic & tolerance verification",
      dimsLabel: "Critical Envelope Dimensions",
      shaftSpec: "Output Shaft & Keyway",
      housingSpec: "Housing Envelope (W × H)",
      flangeSpec: "Mounting Flange Standard",
      metallurgy: "Gear Metallurgy",
      metallurgyVal: "Case-Hardened Forged 18CrNiMo7-6 Alloy Steel (60 HRC)",
      exportPdf: "Download Technical Spec Sheet (PDF)",
      requestStep: "Request 3D CAD (.STEP / .IGES)",
      close: "Close Blueprint",
      schematicNote: "* All dimensions conform to DIN 747 and AGMA standards. Tolerances ISO h6 on shafts."
    },
    showcase: {
      title: "Flagship Industrial Gearbox Series",
      subtitle: "Sinergy hardened tooth surface industrial gearboxes built for metallurgy, cement, wind power, paper mills, and industrial compressors.",
      seriesNames: {
        planetary: "SG-P Series Planetary Reducers",
        helical: "SG-H Parallel Shaft Helical Units",
        bevel: "SG-B Right-Angle Helical-Bevel",
        worm: "SG-W Heavy-Duty Worm Reducers",
        crane: "SG-C Crane Hoist & Winch Drives"
      },
      seriesDesc: {
        planetary: "Compact high-torque density planetary transmission with optimized load sharing across 3 to 4 planet gears.",
        helical: "High-efficiency multi-stage parallel shaft reducers with precision ground profile teeth for silent operation.",
        bevel: "Robust right-angle drives featuring Klingelnberg spiral bevel gears for maximum shock load resistance.",
        worm: "Severe-duty bronze-steel worm gear reducers providing self-locking capability and smooth angular power flow.",
        crane: "Specialized hoist drum drives engineered with reinforced dual bearings for extreme radial wire rope tension."
      },
      featuresLabel: "Key Mechanical Advantages:"
    },
    engineering: {
      title: "Uncompromising Mechanical Integrity",
      subtitle: "Located in Lishui, Nanjing, at the source of the Qinhuai River, we perform advanced non-destructive ultrasonic flaw detection and 3-coordinate testing.",
      standards: [
        { title: "High-End CNC Grinding", desc: "Imported Rapid 2000, Rapid 2500, ZPI25, Rapid 1250XL, and ZE1200 gear grinding machines with profile/lead modification." },
        { title: "Klingelnberg Milling", desc: "Equipped with Klingelnberg spiral bevel gear C100U milling machines for advanced bevel tooth-face machining." },
        { title: "Ultrasonic Flaw Detection", desc: "Equipped with advanced imported ultrasonic flaw detectors and large-scale three-coordinate gear precision testing instruments." },
        { title: "Heavy Cutting Machinery", desc: "CW61160 heavy-duty horizontal lathes, CNC vertical lathes, gantry machining centers, and P2800 CNC gear hobbers handle massive sizes." }
      ]
    },
    quote: {
      title: "Request Engineering Consultation & Custom Quote",
      subtitle: "Our Nanjing-based applications engineering team responds with detailed drawings and thermal sizing within 4 hours.",
      formName: "Lead Engineer Name *",
      formEmail: "Corporate Email *",
      formCompany: "Company / Institution *",
      formCountry: "Project Destination Country",
      formSeries: "Target Gearbox Series",
      formTorqueReq: "Estimated Torque / Power Requirement",
      formMessage: "Custom Dimensional Requirements / Environmental Conditions",
      submitBtn: "Transmit Engineering Inquiry",
      successTitle: "Inquiry Successfully Transmitted",
      successDesc: "Your specifications have been routed to our Senior Application Engineering desk in Nanjing. Ref #SG-2026-Nanjing."
    },
    footer: {
      desc: "Nanjing Sinergy Gearing Technology Company Ltd. (Sinergy Gearing) is a premier industrial manufacturer of heavy-duty gearboxes, custom non-standard transmissions, and spare parts.",
      rights: "© 2026 Nanjing Sinergy Gearing Technology Company Ltd. All rights reserved.",
      headquarters: "Company address: Qinyin Avenue 168, Lishui Development Zone, City of Nanjing, Jiangsu Province, P.R. of China"
    }
  },
  zh: {
    brandSubtitle: "重型工业传动工程 • 南京熙能机齿轮科技有限公司",
    nav: {
      lookupTool: "尺寸选型查询",
      products: "减速机系列",
      specs: "制造装备与能力",
      contact: "定制报价",
      quoteBtn: "技术工程师咨询"
    },
    hero: {
      badge: "南京熙能机齿轮科技有限公司 • 熙能 (SINERGY) 品牌",
      title: "坚如磐石的品质。重载传动的核心力量。",
      subtitle: "南京熙能机齿轮科技有限公司专业从事高品质硬齿面工业减速箱及增速箱的研发设计、测绘优化、非标设计制造、大修、以及配件制造服务。",
      ctaLookup: "立即进入尺寸选型工具",
      ctaCatalog: "浏览产品系列",
      stats: {
        torque: "120,000+",
        torqueLabel: "最大公称扭矩 (Nm)",
        efficiency: "98.6%",
        efficiencyLabel: "机械传动效率",
        global: "¥44.2M",
        globalLabel: "注册资本",
        iso: "AGMA 12",
        isoLabel: "采用 DIN 3990 制造标准"
      }
    },
    lookup: {
      title: "硬齿面工业减速机定制尺寸与CAD规格查询",
      subtitle: "按扭矩、速比及精确输出轴外形尺寸进行筛选。专为精密机械与重型装备工程匹配设计。",
      filterSeries: "减速机类型",
      allSeries: "全部工业系列",
      filterMinTorque: "最小扭矩 (Nm)",
      filterMaxRatio: "最大传动比 (i)",
      filterShaftDia: "输出轴径 Ø (mm)",
      searchPlaceholder: "搜索型号代码 (例如 SG-P800)...",
      unitSystem: "单位制:",
      metric: "公制 (mm / Nm)",
      imperial: "英制 (in / lb-ft)",
      resultsCount: "款符合技术要求的减速机配置",
      table: {
        model: "产品型号代码",
        series: "系列类型",
        torque: "额定扭矩",
        ratio: "传动比范围 (i)",
        shaftDia: "轴径 Ø",
        length: "总长度 (L1)",
        flange: "法兰盘 Ø (M)",
        weight: "单机重量",
        cadBlueprint: "工程图纸与CAD",
        action: "查看规格"
      },
      noResults: "没有符合您当前尺寸过滤条件的标准型号。我们的工程团队可按特殊公差为您定制加工减速机。",
      resetFilters: "重置过滤条件",
      viewSpecs: "工程图纸"
    },
    cadModal: {
      title: "工程技术蓝图与结构示意",
      subtitle: "高精度2D外形包络尺寸与公差校验",
      dimsLabel: "关键包络边界尺寸",
      shaftSpec: "输出轴与键槽规格",
      housingSpec: "箱体包络尺寸 (宽 × 高)",
      flangeSpec: "安装法兰接口标准",
      metallurgy: "齿轮核心材料",
      metallurgyVal: "渗碳淬火锻造 18CrNiMo7-6 合金钢 (表面硬度 60 HRC)",
      exportPdf: "下载技术规格书 (PDF)",
      requestStep: "索取 3D CAD 模型 (.STEP / .IGES)",
      close: "关闭图纸",
      schematicNote: "* 所有设计尺寸均符合 DIN 747 及 AGMA 工业标准。轴径公差采用 ISO h6。"
    },
    showcase: {
      title: "旗舰工业减速机系列",
      subtitle: "熙能 (Sinergy) 硬齿面工业减速箱广泛应用于冶金设备、环保造纸、水泥机械、有色金属、风力发电、火力发电及工业压缩机等重型装备行业。",
      seriesNames: {
        planetary: "SG-P 系列高功率密度行星减速机",
        helical: "SG-H 平行轴斜齿轮减速机",
        bevel: "SG-B 直角斜齿轮-伞齿轮驱动箱",
        worm: "SG-W 重型蜗轮蜗杆减速机",
        crane: "SG-C 起重机卷筒与绞车专用驱动"
      },
      seriesDesc: {
        planetary: "结构紧凑的高扭矩密度行星传动，通过3至4个行星轮实现完美的载荷均布。",
        helical: "高效率多级平行轴减速装置，采用磨削修形齿面，运行极度平稳安静。",
        bevel: "坚固的直角传动单元，采用克林贝格螺旋伞齿轮，具备极高的抗冲击载荷能力。",
        worm: "重载耐磨青铜-钢蜗轮减速机，提供极佳的自锁性能与顺滑的直角动力传输。",
        crane: "专为起重机卷筒设计的驱动箱，加强型双轴承承受极端的钢丝绳径向拉力。"
      },
      featuresLabel: "核心机械性能优势:"
    },
    engineering: {
      title: "严苛绝伦的机械可靠性与制造实力",
      subtitle: "公司坐落于江苏省南京市溧水开发区，地处秦淮河源头，六朝古都。公司全线配有国际领先的高精密加工及质量检测设备。",
      standards: [
        { title: "进口高效成形磨齿", desc: "配备 Rapid 2000、Rapid 2500、ZPI25、Rapid 1250XL 及 ZE1200 等成形磨齿机及高精度数控研磨中心。" },
        { title: "克林贝格螺旋伞齿铣齿", desc: "配有 Klingelnberg 数控 C100U 螺旋伞齿轮铣齿机，满足精密重型直角驱动产品开发。" },
        { title: "超声及三坐标高精检测", desc: "配备进口超声波探伤仪、进口大型三坐标齿轮精密检测仪，实现全过程探伤与精度监控。" },
        { title: "重型切削机床机群", desc: "配置重型卧式车床 CW61160、数控立式加工中心、龙门加工中心、立车及进口高效滚齿机 HF2000 和 P2800。" }
      ]
    },
    quote: {
      title: "申请技术工程咨询与定制报价",
      subtitle: "我们的南京技术应用团队将在4小时内为您提供详细的外形尺寸图纸、测绘方案或热功率校核表。",
      formName: "主管工程师姓名 *",
      formEmail: "企业工作邮箱 *",
      formCompany: "公司 / 机构名称 *",
      formCountry: "项目所在地国家",
      formSeries: "意向减速机系列",
      formTorqueReq: "预估扭矩 / 功率需求",
      formMessage: "特殊尺寸限制 / 环境工况说明 / 测绘改造需求",
      submitBtn: "发送工程技术需求",
      successTitle: "需求已成功提交",
      successDesc: "您的技术参数已转交至南京应用工程部。咨询单号：#SG-2026-NJ。"
    },
    footer: {
      desc: "南京熙能机齿轮科技有限公司（熙能 Sinergy 减速机）是领先的硬齿面工业减速机、非标定制传动箱、大修测绘与备品配件的研发设计和制造商。",
      rights: "© 2026 南京熙能机齿轮科技有限公司 版权所有。",
      headquarters: "厂址：中国江苏省南京市溧水区溧水开发区琴音大道168号"
    }
  },
  fr: {
    brandSubtitle: "Ingénierie de Transmissions Industrielles • Nanjing",
    nav: {
      lookupTool: "Calculateur Dimensions",
      products: "Gammes Réducteurs",
      specs: "Capacité de Production",
      contact: "Devis Custom",
      quoteBtn: "Consultation Ingénieur"
    },
    hero: {
      badge: "NANJING SINERGY GEARING TECHNOLOGY • MARQUE SINERGY",
      title: "Ingénierie à Toute Épreuve. Puissance Lourde.",
      subtitle: "Nanjing Sinergy Gearing Technology Company Ltd. est spécialisée dans la R&D, la conception, le profilage, l'optimisation et la fabrication de réducteurs industriels lourds à denture cémentée.",
      ctaLookup: "Ouvrir le Calculateur de Dimensions",
      ctaCatalog: "Explorer les Séries",
      stats: {
        torque: "120 000+",
        torqueLabel: "Couple Nominal Max (Nm)",
        efficiency: "98.6%",
        efficiencyLabel: "Rendement Mécanique",
        global: "¥44.2M",
        globalLabel: "Capital Social",
        iso: "AGMA 12",
        isoLabel: "Normes DIN 3990 Appliquées"
      }
    },
    lookup: {
      title: "Sélection de Dimensions Réducteurs & Plans CAO",
      subtitle: "Filtrez par couple nominal, rapport de réduction et diamètre d'arbre mécanique exact.",
      filterSeries: "Série Réducteur",
      allSeries: "Toutes les Séries",
      filterMinTorque: "Couple Min (Nm)",
      filterMaxRatio: "Rapport Max (i)",
      filterShaftDia: "Ø Arbre (mm)",
      searchPlaceholder: "Rechercher la désignation (ex: SG-P800)...",
      unitSystem: "Unités :",
      metric: "Métrique (mm / Nm)",
      imperial: "Impérial (in / lb-ft)",
      resultsCount: "configurations compatibles trouvées",
      table: {
        model: "Désignation Modèle",
        series: "Type de Série",
        torque: "Couple Nominal",
        ratio: "Rapport (i)",
        shaftDia: "Ø Arbre Sortie",
        length: "Longueur Totale (L1)",
        flange: "Ø Bride (M)",
        weight: "Poids Unitaire",
        cadBlueprint: "Plan & Schéma CAO",
        action: "Spécifications"
      },
      noResults: "Aucun modèle standard ne correspond exactement à vos filtres. Notre département d'usinage fabrique sur mesure selon vos tolérances.",
      resetFilters: "Réinitialiser les Filtres",
      viewSpecs: "Plan Technique"
    },
    cadModal: {
      title: "Plan d'Ingénierie Mécanique 2D",
      subtitle: "Schéma coté de précision et vérification des tolérances d'encombrement",
      dimsLabel: "Dimensions d'Encombrement Critiques",
      shaftSpec: "Arbre de Sortie & Clavette",
      housingSpec: "Carter Principal (L × H)",
      flangeSpec: "Norme de Bride de Fixation",
      metallurgy: "Métallurgie des Engrenages",
      metallurgyVal: "Acier Forgé Cémenté-Trempé 18CrNiMo7-6 (60 HRC)",
      exportPdf: "Télécharger Fiche Technique (PDF)",
      requestStep: "Demander Fichier CAO 3D (.STEP)",
      close: "Fermer le Plan",
      schematicNote: "* Toutes les dimensions respectent les normes DIN 747 et AGMA. Tolérance ISO h6 sur arbres."
    },
    showcase: {
      title: "Séries Emblématiques de Réducteurs",
      subtitle: "Les réducteurs industriels Sinergy à denture cémentée sont largement utilisés en métallurgie, cimenterie, éolien, papeterie et compresseurs.",
      seriesNames: {
        planetary: "Série SG-P Réducteurs Planétaires",
        helical: "Série SG-H à Arbres Parallèles",
        bevel: "Série SG-B Orthogonaux à Couple Conique",
        worm: "Série SG-W Réducteurs à Roue et Vis",
        crane: "Série SG-C Entraînements de Treuils & Levage"
      },
      seriesDesc: {
        planetary: "Densité de couple maximale grâce à une répartition synchrone de charge sur 3 à 4 satellites.",
        helical: "Réducteurs multi-étages haute performance avec denture rectifiée pour un silence absolu.",
        bevel: "Transmission d'angle robuste avec engrenages Klingelnberg résistant aux pics de chocs violents.",
        worm: "Systèmes roue-vis en bronze spécial offrant une irréversibilité et une transmission angulaire douce.",
        crane: "Boîtiers de treuil à roulements renforcés supportant des tensions radiales extrêmes de câbles."
      },
      featuresLabel: "Avantages Mécaniques Clés :"
    },
    engineering: {
      title: "Usinage d'Engrenages & Fiabilité Industrielle",
      subtitle: "Situé à Lishui, Nanjing, à la source de la rivière Qinhuai, notre site de production intègre un outillage CNC d'importation et un contrôle tridimensionnel.",
      standards: [
        { title: "Rectification CNC", desc: "Rectifieuses d'engrenages importées Rapid 2000, Rapid 2500, ZPI25, Rapid 1250XL et ZE1200 pour le profilage haute performance." },
        { title: "Taillage Klingelnberg", desc: "Équipé de fraiseuses pour couples coniques spiralés Klingelnberg C100U de haute technicité mécanique." },
        { title: "Contrôle Ultrasons", desc: "Détecteurs de défauts à ultrasons importés et grands appareils tridimensionnels de mesure de précision d'engrenages." },
        { title: "Usinage Lourd", desc: "Tours horizontaux lourds CW61160, centres de fraisage à portique, tours verticaux CNC, et machines de taillage CNC HF2000 / P2800." }
      ]
    },
    quote: {
      title: "Demande de Consultation & Devis Ingénierie",
      subtitle: "Notre bureau d'études basé à Nanjing répond avec plans d'encombrement et notes de calcul sous 4 heures.",
      formName: "Nom de l'Ingénieur Chef *",
      formEmail: "Email Professionnel *",
      formCompany: "Entreprise / Société *",
      formCountry: "Pays de Destination du Projet",
      formSeries: "Série de Réducteur Ciblée",
      formTorqueReq: "Estimation du Couple / Puissance",
      formMessage: "Contraintes Spécifiques de Dimensions ou d'Environnement",
      submitBtn: "Transmettre la Demande Technique",
      successTitle: "Demande Transmise avec Succès",
      successDesc: "Vos spécifications ont été acheminées à notre bureau d'ingénierie d'application à Nanjing. Réf #SG-2026-Nanjing."
    },
    footer: {
      desc: "Nanjing Sinergy Gearing Technology Company Ltd. (Sinergy Gearing) est un constructeur de premier plan de réducteurs industriels lourds, d'engrenages spéciaux et de pièces détachées.",
      rights: "© 2026 Nanjing Sinergy Gearing Technology Company Ltd. Tous droits réservés.",
      headquarters: "Usine : Qinyin Avenue 168, Zone de développement de Lishui, Nanjing, Jiangsu, Chine"
    }
  },
  ar: {
    brandSubtitle: "هندسة نقل الحركة الصناعية شديدة التحمل • نانجينغ",
    nav: {
      lookupTool: "البحث عن الأبعاد",
      products: "سلاسل علب التروس",
      specs: "معدات وقدرات التصنيع",
      contact: "طلب تسعير مخصص",
      quoteBtn: "استشارة مهندس مختص"
    },
    hero: {
      badge: "شركة نانجينغ شيننجي لتكنولوجيا التروس • علامة SiNERGY التجارية",
      title: "هندسة صلبة كالصخر. قوة نقل الحركة الشاقة.",
      subtitle: "تتخصص شركة نانجينغ شيننجي لتكنولوجيا التروس المحدودة في البحث والتطوير والتصميم وتخطيط ومطابقة وتصنيع وصيانة علب التروس الميكانيكية ذات الأسنان الصلبة وتوفير قطع الغيار فائقة الأداء.",
      ctaLookup: "فتح أداة البحث عن الأبعاد",
      ctaCatalog: "استكشاف سلاسل المنتجات",
      stats: {
        torque: "+120,000",
        torqueLabel: "أقصى عزم دوران اسمي (نيوتن متر)",
        efficiency: "98.6%",
        efficiencyLabel: "الكفاءة الميكانيكية",
        global: "¥44.2M",
        globalLabel: "رأس المال المسجل",
        iso: "AGMA 12",
        isoLabel: "تطبيق معايير التصنيع DIN 3990"
      }
    },
    lookup: {
      title: "البحث الدقيق عن أبعاد علب التروس ومخططات CAD",
      subtitle: "قم بالتصفية حسب عزم الدوران، نسبة التخفيض، وأبعاد عمود الإدارة الميكانيكي بدقة متناهية.",
      filterSeries: "سلسلة علب التروس",
      allSeries: "جميع السلاسل الصناعية",
      filterMinTorque: "الحد الأدنى للعزم (Nm)",
      filterMaxRatio: "أقصى نسبة تخفيض (i)",
      filterShaftDia: "قطر العمود Ø (mm)",
      searchPlaceholder: "البحث عن رمز الموديل (مثال SG-P800)...",
      unitSystem: "نظام الوحدات:",
      metric: "متري (mm / Nm)",
      imperial: "إمبراطوري (in / lb-ft)",
      resultsCount: "تكوينات متوافقة مع المتطلبات الهندسية",
      table: {
        model: "رمز الموديل",
        series: "نوع السلسلة",
        torque: "العزم الاسمي",
        ratio: "نسبة التخفيض (i)",
        shaftDia: "قطر عمود الخروج Ø",
        length: "الطول الكلي (L1)",
        flange: "قطر الفلانشة Ø (M)",
        weight: "وزن الوحدة",
        cadBlueprint: "المخطط الهندسي CAD",
        action: "المواصفات"
      },
      noResults: "لا توجد موديلات قياسية تطابق فلاتر الأبعاد بالضبط. يقوم فريقنا الهندسي بتصنيع علب تروس مخصصة حسب التسامحات المطلوبة.",
      resetFilters: "إعادة ضبط فلاتر الأبعاد",
      viewSpecs: "المخطط الفني"
    },
    cadModal: {
      title: "المخطط الهندسي الفني 2D",
      subtitle: "رسم تخطيطي دقيق للأبعاد والتحقق من التسامحات الميكانيكية",
      dimsLabel: "الأبعاد الخارجية الحرجة",
      shaftSpec: "عمود الخروج ومجرى الخابور",
      housingSpec: "أبعاد الهيكل الخارجي (عرض × ارتفاع)",
      flangeSpec: "معيار فلانشة التثبيت",
      metallurgy: "المعادن المكونة للتروس",
      metallurgyVal: "صلب سبائكي مطروق ومقسّى 18CrNiMo7-6 (صلادة 60 HRC)",
      exportPdf: "تحميل ورقة المواصفات الفنية (PDF)",
      requestStep: "طلب نموذج 3D CAD (.STEP)",
      close: "إغلاق المخطط",
      schematicNote: "* جميع الأبعاد تتوافق مع معايير DIN 747 و AGMA. تسامح الأعمدة ISO h6."
    },
    showcase: {
      title: "السلاسل الرائدة لعلب التروس الصناعية",
      subtitle: "تستخدم علب تروس Sinergy ذات الأسنان الصلبة على نطاق واسع في صناعات التعدين، مصانع الحديد والصلب، مصانع الأسمنت، طاقة الرياح، توليد الكهرباء، والضواغط الصناعية.",
      seriesNames: {
        planetary: "سلسلة SG-P علب تروس كوكبية عالية الكثافة",
        helical: "سلسلة SG-H علب تروس ذات أعمدة متوازية",
        bevel: "سلسلة SG-B علب تروس مخروطية متعامدة",
        worm: "سلسلة SG-W مخفضات دودية شديدة التحمل",
        crane: "سلسلة SG-C محركات أسطوانات الونش والرافعات"
      },
      seriesDesc: {
        planetary: "نظام نقل حركة كوكبي مدمج بكثافة عزم عالية مع توزيع متزن للحمل على 3 إلى 4 تروس كوكبية.",
        helical: "مخفضات متعددة المراحل عالية الكفاءة مع أسنان مجلوخة بدقة فائقة لتشغيل صامت تماماً.",
        bevel: "وحدات متعامدة قوية تتميز بتروس مخروطية حلزونية لمقاومة صدمات الحمل العالية.",
        worm: "مخفضات دودية من البرونز والصلب توفر خاصية القفل الذاتي ونقل حركة زاوي سلس.",
        crane: "وحدات متخصصة لأسطوانات الرفع مزودة بمحامل مدعمة لتحمل شد الحبال الفولاذية القاسي."
      },
      featuresLabel: "المزايا الميكانيكية الرئيسية:"
    },
    engineering: {
      title: "القدرات الهندسية ومعدات التصنيع الفائقة",
      subtitle: "تقع منشأتنا في منطقة ليشوي بمدينة نانجينغ العريقة عند نبع نهر تشينهواي. ونمتلك أحدث معدات التصنيع والتحقق الهندسي عالي الدقة في العالم.",
      standards: [
        { title: "تجليخ تروس CNC مستورد", desc: "مجهزة بماكينات تجليخ تروس عالية الأداء مستوردة من فئات Rapid 2000 و Rapid 2500 و ZPI25 و Rapid 1250XL و ZE1200." },
        { title: "ماكينات قطع تروس Klingelnberg", desc: "نمتلك ماكينة قطع التروس الحلزونية المخروطية Klingelnberg C100U المتطورة لتصنيع مخفضات الحركة المتعامدة بدقة متناهية." },
        { title: "أجهزة كشف العيوب والمقاييس", desc: "مزودة بأجهزة متطورة مستوردة للكشف بالموجات فوق الصوتية وأنظمة قياس إحداثية ثلاثية أبعاد للتحقق الشامل من التروس والأسنان." },
        { title: "أسطول مخارط القطع الشاق", desc: "نمتلك مخارط أفقية شاقة CW61160، ومراكز تشغيل بوابية، ومخارط عمودية CNC، ومعدات حفر التروس عالية الكفاءة HF2000 و P2800." }
      ]
    },
    quote: {
      title: "طلب استشارة هندسية وتسعير مخصص",
      subtitle: "يقوم فريقنا الهندسي التطبيقي في نانجينغ بالرد بالرسومات وتحديد أبعاد الحركة والمكافئات الحرارية خلال 4 ساعات.",
      formName: "اسم المهندس المسؤول *",
      formEmail: "البريد الإلكتروني للشركة *",
      formCompany: "اسم الشركة / المؤسسة *",
      formCountry: "دولة وجهة المشروع",
      formSeries: "سلسلة علب التروس المطلوبة",
      formTorqueReq: "العزم التقديري / القدرة المطلوبة",
      formMessage: "متطلبات الأبعاد الخاصة / ظروف البيئة المحيطة / تفاصيل المسح والتصميم",
      submitBtn: "إرسال الاستفسار الهندسي",
      successTitle: "تم إرسال استفسارك الهندسي بنجاح",
      successDesc: "تم تحويل مواصفاتك إلى قسم هندسة التطبيقات الميكانيكية العليا في نانجينغ. رقم المرجع: #SG-2026-Nanjing."
    },
    footer: {
      desc: "شركة نانجينغ شيننجي لتكنولوجيا التروس المحدودة (مخفضات Sinergy) هي شركة رائدة عالمياً في تطوير وتصميم وتصنيع علب التروس ذات الأسنان الصلبة وعمليات المسح والمطابقة والصيانة وقطع الغيار.",
      rights: "© 2026 شركة نانجينغ شيننجي لتكنولوجيا التروس المحدودة. جميع الحقوق محفوظة.",
      headquarters: "عنوان الشركة: 168 طريق قينيين، منطقة ليشوي للتنمية، مدينة نانجينغ، مقاطعة جيانغسو، جمهورية الصين الشعبية"
    }
  },
  ru: {
    brandSubtitle: "Инжиниринг тяжелонагруженных промышленных трансмиссий • Нанкин",
    nav: {
      lookupTool: "Подбор размеров",
      products: "Серии редукторов",
      specs: "Производственное оборудование",
      contact: "Запрос расчета",
      quoteBtn: "Консультация инженера"
    },
    hero: {
      badge: "NANJING SINERGY GEARING TECHNOLOGY • БРЕНД SINERGY",
      title: "Несокрушимая инженерия. Мощные трансмиссии.",
      subtitle: "Nanjing Sinergy Gearing Technology Company Ltd. специализируется на исследованиях, проектировании, оптимизации, нетиповом производстве, ремонте и изготовлении запчастей для высокоэффективных промышленных редукторов с закаленными шестернями.",
      ctaLookup: "Открыть подборщик размеров",
      ctaCatalog: "Каталог серий продукции",
      stats: {
        torque: "120 000+",
        torqueLabel: "Макс. номинальный крутящий момент (Нм)",
        efficiency: "98.6%",
        efficiencyLabel: "Механический КПД",
        global: "¥44.2M",
        globalLabel: "Зарегистрированный капитал",
        iso: "AGMA 12",
        isoLabel: "Применяются стандарты DIN 3990"
      }
    },
    lookup: {
      title: "Подбор габаритных размеров и CAD-спецификаций",
      subtitle: "Фильтрация по крутящему моменту, передаточному числу и точном диаметру вала. Создано для точного проектирования.",
      filterSeries: "Серия редуктора",
      allSeries: "Все промышленные серии",
      filterMinTorque: "Мин. момент (Нм)",
      filterMaxRatio: "Макс. передаточное число (i)",
      filterShaftDia: "Ø вала (мм)",
      searchPlaceholder: "Поиск по обозначению (напр. SG-P800)...",
      unitSystem: "Единицы:",
      metric: "Метрические (мм / Нм)",
      imperial: "Дюймовые (in / фунт-фут)",
      resultsCount: "конфигураций редукторов, соответствующих параметрам",
      table: {
        model: "Обозначение модели",
        series: "Тип серии",
        torque: "Номинальный момент",
        ratio: "Передаточное число (i)",
        shaftDia: "Ø выходного вала",
        length: "Общая длина (L1)",
        flange: "Ø фланца (M)",
        weight: "Вес агрегата",
        cadBlueprint: "Чертеж и CAD-модель",
        action: "Параметры"
      },
      noResults: "Стандартные модели не найдены. Наш инженерный отдел производит редукторы по индивидуальным допускам заказчика.",
      resetFilters: "Сбросить фильтры размеров",
      viewSpecs: "Тех. чертеж"
    },
    cadModal: {
      title: "Инженерно-технический чертеж 2D",
      subtitle: "Прецизионная схема габаритных размеров и допусков",
      dimsLabel: "Критически важные габариты",
      shaftSpec: "Выходной вал и шпоночный паз",
      housingSpec: "Габариты корпуса (Ш × В)",
      flangeSpec: "Стандарт крепежного фланца",
      metallurgy: "Материал шестерен",
      metallurgyVal: "Кованая цементированная легированная сталь 18CrNiMo7-6 (60 HRC)",
      exportPdf: "Скачать тех. спецификацию (PDF)",
      requestStep: "Запросить 3D CAD (.STEP / .IGES)",
      close: "Закрыть чертеж",
      schematicNote: "* Все размеры соответствуют стандартам DIN 747 и AGMA. Допуски валов ISO h6."
    },
    showcase: {
      title: "Флагманские серии промышленных редукторов",
      subtitle: "Редукторы Sinergy с закаленными рабочими поверхностями широко применяются в металлургии, бумажной промышленности, производстве цемента, ветроэнергетике, тепловой энергетике и компрессоростроении.",
      seriesNames: {
        planetary: "Серия SG-P Планетарные редукторы",
        helical: "Серия SG-H Цилиндрические с параллельными валами",
        bevel: "Серия SG-B Коническо-цилиндрические угловые",
        worm: "Серия SG-W Тяжелые червячные редукторы",
        crane: "Серия SG-C Приводы крановых барабанов и лебедок"
      },
      seriesDesc: {
        planetary: "Компактная планетарная трансмиссия с высокой плотностью момента и распределением нагрузки на 3-4 сателлита.",
        helical: "Высокоэффективные многоступенчатые редукторы со шлифованным профилем зуба для бесшумной работы.",
        bevel: "Мощные угловые приводы со спиральными коническими шестернями Klingelnberg для защиты от ударных нагрузок.",
        worm: "Износостойкие бронзо-стальные червячные редукторы с самоторможением и плавным угловым вращением.",
        crane: "Специализированные приводы лебедок с усиленными подшипниками для экстремального натяжения троса."
      },
      featuresLabel: "Ключевые механические преимущества:"
    },
    engineering: {
      title: "Бескомпромиссное качество и производственные мощности",
      subtitle: "Наше производство расположено в Лишуе (Нанкин, исток реки Циньхуай). Мы оснащены передовым импортным обрабатывающим и измерительным парком.",
      standards: [
        { title: "Прецизионное шлифование", desc: "Импортные зубошлифовальные станки Rapid 2000, Rapid 2500, ZPI25, Rapid 1250XL и ZE1200 для прецизионной доводки зубьев." },
        { title: "Нарезание Klingelnberg", desc: "Высокотехнологичный станок Klingelnberg C100U для спирально-конических передач обеспечивает безупречную угловую кинематику." },
        { title: "Контроль и ультразвук", desc: "Импортные дефектоскопы ультразвукового контроля качества и крупные трехкоординатные зубоизмерительные машины." },
        { title: "Тяжелый токарный флот", desc: "Тяжелые горизонтальные токарные станки CW61160, портальные центры, токарно-карусельные станки ЧПУ и зубофрезерные P2800." }
      ]
    },
    quote: {
      title: "Запрос консультации инженера и расчета стоимости",
      subtitle: "Наш технический отдел в Нанкине предоставляет подробные чертежи, результаты тепловых расчетов и аналоги в течение 4 часов.",
      formName: "Имя ведущего инженера *",
      formEmail: "Корпоративный Email *",
      formCompany: "Название компании / завода *",
      formCountry: "Страна реализации проекта",
      formSeries: "Интересующая серия редукторов",
      formTorqueReq: "Требуемый крутящий момент / Мощность",
      formMessage: "Особые требования к размерам, условиям эксплуатации или чертежно-изыскательным работам",
      submitBtn: "Отправить технический запрос",
      successTitle: "Запрос успешно передан инженерам",
      successDesc: "Ваши спецификации направлены в инженерный отдел Nanjing. Реф. № #SG-2026-Nanjing."
    },
    footer: {
      desc: "Nanjing Sinergy Gearing Technology Company Ltd. (Sinergy Gearing) — ведущий разработчик и производитель тяжелых редукторов, нетиповых передач, ремонта и запасных частей.",
      rights: "© 2026 Nanjing Sinergy Gearing Technology Company Ltd. Все права защищены.",
      headquarters: "Адрес завода: КНР, провинция Цзянсу, г. Нанкин, зона развития Лишуй, ул. Циньинь, 168"
    }
  }
};
