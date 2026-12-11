export type SlideTheme = 'dark' | 'light' | 'split' | 'photo-dark' | 'photo-light';

export type MorphPattern =
  | 'intro-cover'
  | 'cover-rings'
  | 'horizon-arch'
  | 'split-arc'
  | 'pillars-grid'
  | 'balance-beam'
  | 'constellation'
  | 'left-index'
  | 'blueprint'
  | 'segments'
  | 'feature-twin'
  | 'sustainability'
  | 'channels'
  | 'closing';

export type ChapterId =
  | 'introduction'
  | 'foundation'
  | 'strategy'
  | 'tactics'
  | 'measurement'
  | 'execution'
  | 'social-media'
  | 'recommendations'
  | 'campaign-planning'
  | 'digital-platform';

export type SlideLayoutType =
  | 'project-name'
  | 'project-members'
  | 'business-model'
  | 'project-objective'
  | 'how-we-achieve-it'
  | 'vision-mission'
  | 'mission-pillars'
  | 'marketing-strategy'
  | 'tactics-brand'
  | 'tactics-digital'
  | 'tactics-cx'
  | 'tactics-innovation'
  | 'tactics-sustainability'
  | 'marketing-channels'
  | 'performance-measurement'
  | 'competitive-advantage'
  | 'timeline-budget'
  | 'social-media-overview'
  | 'social-facebook-1'
  | 'social-facebook-2'
  | 'social-facebook-3'
  | 'social-linkedin-1'
  | 'social-linkedin-2'
  | 'social-linkedin-3'
  | 'social-youtube-1'
  | 'social-youtube-2'
  | 'social-tiktok-1'
  | 'social-tiktok-2'
  | 'facebook-paid-campaign'
  | 'facebook-page-performance'
  | 'linkedin-organic-performance'
  | 'facebook-messages-1'
  | 'facebook-messages-2'
  | 'facebook-messages-3'
  | 'rec-content-strategy'
  | 'rec-product-improvement'
  | 'rec-marketing-budget'
  | 'rec-customer-engagement'
  | 'rec-performance-tracking'
  | 'campaign-objectives'
  | 'campaign-actual'
  | 'campaign-proposed'
  | 'campaign-targeting'
  | 'campaign-optimization'
  | 'platform-landing-showcase'
  | 'platform-overview'
  | 'platform-b2c'
  | 'platform-b2b'
  | 'platform-value'
  | 'platform-explore';

export type CampaignPlanningLayoutType =
  | 'campaign-objectives'
  | 'campaign-actual'
  | 'campaign-proposed'
  | 'campaign-targeting'
  | 'campaign-optimization';

export type DigitalPlatformLayoutType =
  | 'platform-landing-showcase'
  | 'platform-overview'
  | 'platform-b2c'
  | 'platform-b2b'
  | 'platform-value'
  | 'platform-explore';

export type RecommendationSlideKey =
  | 'contentStrategy'
  | 'productImprovement'
  | 'marketingBudget'
  | 'customerEngagement'
  | 'performanceTracking';

export type RecommendationIconName =
  | 'book-open'
  | 'message-square'
  | 'video'
  | 'compass'
  | 'calculator'
  | 'shield-check'
  | 'trending-up'
  | 'flask-conical'
  | 'target'
  | 'globe'
  | 'handshake'
  | 'bar-chart-3'
  | 'pie-chart'
  | 'arrow-up-right';

export interface RecommendationItem {
  index: string;
  heading: string;
  description: string;
  highlightPhrase?: string;
  icon: RecommendationIconName;
}

export interface RecommendationSlideContent {
  title: string;
  subtitle: string;
  items: RecommendationItem[];
  benchmark?: {
    title: string;
    disclaimerAr: string;
    metrics: { value: string; labelAr: string }[];
  };
  expectedImpact: string;
  expectedImpactHighlight?: string;
}

export interface SlideDefinition {
  id: number;
  number: string;
  chapter: ChapterId;
  chapterLabel: string;
  title: string;
  subtitle: string;
  theme: SlideTheme;
  morph: MorphPattern;
  kicker: string;
  summaryPoints: string[];
  speakerNotes: string;
  layoutType: SlideLayoutType;
}

export const BRAND_ASSETS = {
  officialLogo: '/assets/al_mezan_logo_transparent.png',
  heroMonumentalConcrete: '/src/assets/images/hero_monumental_concrete_1794843358670.jpg',
  balanceSculpture: '/src/assets/images/balance_architectural_sculpture_1794843359723.jpg',
  smartTraceability: '/src/assets/images/smart_cement_traceability_1794843360395.jpg',
  sustainableAtrium: '/src/assets/images/sustainable_architecture_atrium_1794843360822.jpg',
};

export const CHAPTERS: { id: ChapterId; label: string; range: string }[] = [
  { id: 'introduction', label: '00. Introduction', range: 'Slides 01–05' },
  { id: 'foundation', label: '01. Vision & Mission', range: 'Slides 06–07' },
  { id: 'strategy', label: '02. Strategy', range: 'Slide 08' },
  { id: 'tactics', label: '03. Tactics & Channels', range: 'Slides 09–14' },
  { id: 'measurement', label: '04. KPIs & Advantage', range: 'Slides 15–16' },
  { id: 'execution', label: '05. Timeline & Budget', range: 'Slide 17' },
  { id: 'social-media', label: '06. Social Media', range: 'Slides 18–34' },
  { id: 'recommendations', label: '07. Recommendations', range: 'Slides 35–39' },
  { id: 'campaign-planning', label: '08. Campaign Planning', range: 'Slides 40–44' },
  { id: 'digital-platform', label: '09. Digital Platform', range: 'Slides 45–50' },
];

export const PRESENTATION_CONTENT = {
  projectOverview: {
    englishTitle: 'AL MEZAN',
    arabicTitle: 'مشروع الميزان',
    tagline: 'MORE THAN CEMENT. A SMARTER CONSTRUCTION EXPERIENCE.',
  },
  team: {
    leader: {
      name: 'Adham Hesham',
      initials: 'AH',
      role: 'Team Leader',
    },
    members: [
      { name: 'Mustafa Adel', initials: 'MA', index: '01' },
      { name: 'Goody Ahmed', initials: 'GA', index: '02' },
      { name: 'Mahmoud Taher', initials: 'MT', index: '03' },
      { name: 'Maha Abdel Nasser', initials: 'MN', index: '04' },
      { name: 'Ziad Salah', initials: 'ZS', index: '05' },
    ],
  },
  businessModel: {
    keyPartners: [
      { text: 'الموزعون والتجار.', proposed: false },
      { text: 'شركات النقل والخدمات اللوجستية.', proposed: false },
      { text: 'شركات المقاولات والمشروعات الإنشائية.', proposed: false },
      { text: 'شركاء التكنولوجيا والتطوير الرقمي.', proposed: true },
    ],
    keyActivities: [
      'إنتاج وتوفير منتجات الأسمنت.',
      'تطوير وإدارة المنصة الرقمية.',
      'تقديم أدوات الاختيار الذكي وحساب الكميات.',
      'إعداد المحتوى الفني والتعليمي.',
      'تطوير تجربة العملاء وتحسين الخدمات.',
    ],
    keyResources: [
      'العلامة التجارية والهوية الرسمية للميزان.',
      'منتجات الأسمنت والبيانات الفنية الخاصة بها.',
      'المنصة الرقمية والبنية التكنولوجية.',
      'الأدوات والخدمات الرقمية الذكية.',
      'المحتوى التسويقي والفني وفريق العمل.',
    ],
    valuePropositions: [
      'مساعدة العملاء على اختيار نوع الأسمنت المناسب لمشروعاتهم.',
      'تقدير كميات الأسمنت المطلوبة.',
      'توفير المعلومات الفنية والتعليمية.',
      'تنظيم احتياجات ومراحل المشروع.',
      'تقديم تجربة رقمية متكاملة تتجاوز مجرد شراء الأسمنت.',
    ],
    customerRelationships: [
      'تقديم الإرشادات والمعلومات الفنية.',
      'توفير أدوات رقمية تفاعلية.',
      'إتاحة مساحة رقمية لإدارة المشروع.',
      'تقديم الدعم والمتابعة.',
      'بناء علاقات مستمرة مع العملاء.',
    ],
    channels: [
      'الموقع الإلكتروني والمنصة الرقمية.',
      'فيسبوك وإنستجرام.',
      'الفيديوهات والمحتوى التعليمي الرقمي.',
      'الحملات التسويقية الرقمية.',
      'الموزعون والتجار.',
    ],
    customerSegments: [
      'أصحاب المنازل.',
      'المقاولون.',
      'شركات المقاولات والإنشاءات.',
      'المهندسون والمتخصصون في مجال البناء.',
      'الموزعون والتجار.',
    ],
    costStructure: [
      'تكاليف الإنتاج والتشغيل.',
      'التخزين والنقل والتوزيع.',
      'تطوير المنصة الرقمية وصيانتها.',
      'التكنولوجيا والأدوات الرقمية.',
      'التسويق وإنتاج المحتوى.',
      'خدمة العملاء ودراسة السوق.',
    ],
    revenueStreams: [
      { text: 'مبيعات منتجات الأسمنت.', proposed: false },
      { text: 'المبيعات للشركات والمشروعات.', proposed: false },
      { text: 'خدمات رقمية مستقبلية محتملة.', proposed: true },
    ],
    note:
      'ملحوظة: الشراكات التكنولوجية والخدمات الرقمية المستقبلية تمثل فرصًا وتوجهات مقترحة وليست أنشطة قائمة مؤكدة.',
  },
  projectObjective: {
    mainObjective:
      'تحويل الميزان من علامة تجارية تقليدية للأسمنت إلى شريك رقمي متكامل يرافق العميل في مختلف مراحل البناء، من اختيار نوع الأسمنت وحساب الكميات إلى الحصول على المعلومات الفنية وإدارة احتياجات المشروع.',
    supportingObjectives: [
      {
        index: '01',
        title: 'تعزيز مكانة العلامة التجارية',
        detail: 'ربط اسم الميزان بالأسمنت والحلول الرقمية الحديثة.',
      },
      {
        index: '02',
        title: 'تحسين تجربة العملاء',
        detail:
          'تقديم تجربة أكثر سهولة ووضوحًا لأصحاب المنازل والمقاولين وشركات البناء.',
      },
      {
        index: '03',
        title: 'تسهيل قرارات البناء',
        detail:
          'مساعدة العملاء في اختيار الأسمنت وتقدير الكميات والوصول للمعلومات الفنية.',
      },
      {
        index: '04',
        title: 'إنشاء منظومة رقمية متكاملة',
        detail: 'جمع الأدوات والخدمات الرقمية في منصة واحدة.',
      },
      {
        index: '05',
        title: 'بناء علاقات مستمرة مع العملاء',
        detail: 'توفير الدعم والمعلومات ومتابعة احتياجات المشروع.',
      },
      {
        index: '06',
        title: 'تطوير التسويق والابتكار',
        detail: 'تعزيز الحضور الرقمي وزيادة تفاعل العملاء مع العلامة التجارية.',
      },
    ],
  },
  howWeAchieveIt: {
    arabicSubtitle: 'كيف نحقق أهدافنا داخل مشروع AL MEZAN؟',
    pillars: [
      {
        index: '01',
        title: 'Digital Marketing & Brand Awareness',
        description:
          'تنفيذ حملات تسويقية على Facebook وLinkedIn، وإنتاج فيديوهات ترويجية للأسمنت، وتصميم إعلانات تستهدف المقاولين والعملاء وشركات البناء، مع ربط الحملات بالموقع الإلكتروني لزيادة الزيارات والتفاعل.',
        scopeNote: 'حملات مقترحة للتنفيذ',
      },
      {
        index: '02',
        title: 'Website & Digital Platform',
        description:
          'تطوير موقع AL MEZAN ليكون المنصة الرئيسية لخدمات الشركة، ويضم Smart Cement Selector وCement Calculator وTechnical Hub وProject Workspace وطلبات الشراء والتوريد.',
        scopeNote: 'أدوات الموقع والتطوير الرقمي',
      },
      {
        index: '03',
        title: 'High Product Quality & Trust',
        description:
          'إظهار أنواع الأسمنت المتاحة ومواصفاتها الفنية واستخداماتها، وتقديم معلومات موثوقة تساعد العملاء على فهم المنتجات وتقييم مدى ملاءمتها لاحتياجات مشروعاتهم.',
        scopeNote: 'عرض المواصفات الفنية للمنتجات',
      },
      {
        index: '04',
        title: 'Personalized Customer Experience',
        description:
          'تخصيص تجربة استخدام الموقع حسب فئة العميل، مثل Homeowner وContractor وEngineer، مع إظهار الأدوات والمعلومات والخدمات المناسبة لاحتياجات كل فئة.',
        scopeNote: 'تخصيص التجربة حسب الفئة',
      },
      {
        index: '05',
        title: 'Customer Relationship & Support',
        description:
          'توفير حسابات للمستخدمين، وإمكانية متابعة الطلبات، وتنظيم احتياجات المشروعات من خلال Project Workspace، وإرسال طلبات الدعم الفني والتواصل مع العملاء.',
        scopeNote: 'إدارة الحسابات والدعم المستمر',
      },
      {
        index: '06',
        title: 'Data-Driven Innovation',
        description:
          'متابعة بيانات استخدام الموقع وتفاعل العملاء مع الأدوات الرقمية والحملات التسويقية، وتحليل النتائج للاستفادة منها في تحسين تجربة المستخدم وتطوير الخدمات والحملات المستقبلية.',
        scopeNote: 'تحسين مستقبلي مبني على البيانات',
      },
    ],
    closingNote:
      'تمثل هذه المحاور الستة منهجية العمل المقترحة لتنفيذ مشروع AL MEZAN، وتجمع بين خصائص الموقع الرقمي وأنشطة التطوير والتسويق المستقبلية دون افتراض تنفيذها مسبقًا.',
  },
  vision:
    'أن تصبح أسمنت الميزان علامة موثوقة في سوق الأسمنت، من خلال تقديم منتجات يعتمد عليها، وتطوير تجربة أكثر سهولة وذكاءً لكل من يعمل في مجال البناء.',
  mission:
    'أن تكون أسمنت الميزان أكثر من مجرد مورد لمنتجات الأسمنت، من خلال تقديم منتجات وحلول تلبي احتياجات قطاع البناء، وبناء علاقات طويلة الأمد مع العملاء، وتوفير تجربة متكاملة تجمع بين الاعتمادية والابتكار وسهولة الوصول إلى المعلومات والخدمات.',
  coreMissionPillars: [
    {
      index: '01',
      title: 'Product Quality & Reliability',
      bullets: [
        'تقديم منتجات أسمنت تلبي احتياجات وتطبيقات البناء المختلفة.',
        'التركيز على الاعتمادية والالتزام بمتطلبات الجودة والمواصفات المعتمدة.',
        'مساعدة العملاء على فهم خصائص المنتجات واختيار الأنسب لمشروعاتهم.',
      ],
    },
    {
      index: '02',
      title: 'Customer-Centric Approach',
      bullets: [
        'فهم احتياجات مختلف شرائح العملاء: الأفراد وأصحاب المنازل، المقاولين، الشركات، والموزعين.',
        'توفير المعلومات والدعم الذي يساعد العملاء على اتخاذ قرارات مناسبة.',
        'بناء علاقات قائمة على الثقة والتواصل المستمر.',
      ],
    },
    {
      index: '03',
      title: 'Digital Solutions',
      bullets: [
        'استخدام التكنولوجيا لتسهيل رحلة العملاء في قطاع البناء.',
        'توفير أدوات رقمية تساعد في اختيار الأسمنت وحساب الاحتياجات والتخطيط للمشروعات.',
        'تحسين الوصول إلى المعلومات الفنية والخدمات من خلال منصة رقمية متكاملة.',
      ],
    },
    {
      index: '04',
      title: 'Innovation & Value Creation',
      bullets: [
        'تطوير خدمات تتجاوز عملية بيع الأسمنت التقليدية.',
        'تقديم حلول تساعد في تحسين التخطيط وإدارة المشروعات ومتابعة احتياجات البناء.',
        'توظيف الابتكار لتقديم قيمة عملية للعملاء وليس مجرد إضافة تكنولوجية.',
      ],
    },
    {
      index: '05',
      title: 'Long-Term Relationships & Responsibility',
      bullets: [
        'بناء شراكات مستمرة مع العملاء والعاملين في قطاع البناء.',
        'دعم الاستخدام الواعي لمواد البناء والموارد.',
        'الاهتمام بتطوير تجربة أكثر كفاءة ومسؤولية في قطاع البناء.',
      ],
    },
  ],
  missionStrategicNotes: {
    longTermRelationships:
      'يعكس أن علاقتنا بالعميل لا تنتهي بمجرد شراء الأسمنت بل تمتد كشراكة مستمرة.',
    responsibility:
      'مفيد خصوصًا مع توجهنا للاستدامة، لكنه لا يلزم أن يكون محورًا مستقلاً دون مبادرات فعلية تدعمه.',
  },
  strategyMain:
    'التحول من مجرد علامة تجارية تقدم الأسمنت إلى شريك في رحلة البناء، من خلال الجمع بين جودة المنتج، والثقة في العلامة التجارية، والحلول الرقمية التي تسهّل تجربة العملاء وتساعدهم على اتخاذ قرارات أفضل.',
  strategicPillars: [
    {
      index: '01',
      title: 'Brand Positioning & Trust',
      summary:
        'ترسيخ صورة Al Mezan كعلامة موثوقة، والتركيز على قيمة المنتج وملاءمته للمشروعات، وبناء هوية بصرية ورسائل موحدة وحملات إبداعية تربط الأسمنت بالثبات والثقة وأهمية الأساس.',
    },
    {
      index: '02',
      title: 'Digital Transformation',
      summary:
        'تطوير الموقع الإلكتروني إلى منصة رقمية متكاملة وليس مجرد موقع تعريفي، وتقديم أدوات اختيار الأسمنت وحاسبات للتخطيط وتقنيات ذكية للمساعدة الفنية.',
    },
    {
      index: '03',
      title: 'Customer Experience',
      summary:
        'تصميم تجارب تناسب الأفراد والمقاولين والشركات والموزعين، وتسهيل الوصول للمعلومات والخدمات، وتوفير مساحة رقمية لمتابعة التوريد والدعم والمستندات وبناء علاقة مستمرة.',
    },
    {
      index: '04',
      title: 'Innovation & Differentiation',
      summary:
        'تقديم خدمات رقمية تضيف قيمة حقيقية وتطوير أدوات مقترحة مثل Project Digital Twin وProject Risk Radar لتتبع المواد والتنبيه للمخاطر ودمج الابتكار في تجربة العميل.',
    },
    {
      index: '05',
      title: 'Sustainable Development',
      summary:
        'إدخال مفاهيم الاستدامة ضمن التجربة الرقمية للمنصة، وتوفير أدوات لفهم الأثر البيئي لمواد البناء ودعم قرارات أكثر وعيًا باستهلاك المواد والاستدامة.',
    },
  ],
  tactics: {
    brandPositioning: [
      'إطلاق حملات إعلانية إبداعية باستخدام أفكار SCAMPER لعرض العلامة التجارية بصورة مختلفة عن الإعلانات التقليدية.',
      'تنفيذ 3 أفكار إعلانية تعتمد على Combination وAdaptation وSubstitution.',
      'توحيد الهوية البصرية والرسائل التسويقية عبر الموقع الإلكتروني ومنصات التواصل الاجتماعي.',
      'إنتاج محتوى يوضح أهمية اختيار الأسمنت المناسب ودوره في مشروعات البناء.',
      'استخدام صور وفيديوهات احترافية تعكس هوية Al Mezan وقيم الثبات والاعتمادية.',
    ],
    scamperConcepts: [
      {
        label: 'Combination',
        detail: 'فكرة إعلانية ضمن منهجية SCAMPER تدمج عناصر العلامة التجارية وقيمتها في صياغة إعلانية مميزة.',
      },
      {
        label: 'Adaptation',
        detail: 'فكرة إعلانية ضمن منهجية SCAMPER تكيّف الرسالة الإبداعية لتعكس الثبات وأهمية الأساس في البناء.',
      },
      {
        label: 'Substitution',
        detail: 'فكرة إعلانية ضمن منهجية SCAMPER تستبدل أساليب الإعلان التقليدية بعرض مختلف لهوية Al Mezan.',
      },
    ],
    digitalTransformationPlatform:
      'تطوير الموقع الإلكتروني وتحويله إلى منصة بناء رقمية متكاملة (Digital Construction Platform) بدلاً من الاكتفاء بموقع تعريفي تقليدي.',
    digitalTools: [
      {
        index: '01',
        title: 'Smart Cement Selector',
        detail: 'أداة تساعد المستخدمين على اختيار نوع الأسمنت المناسب لاحتياجات المشروع.',
      },
      {
        index: '02',
        title: 'Cement Calculator',
        detail: 'أداة لحساب احتياجات الأسمنت والكميات التقديرية.',
      },
      {
        index: '03',
        title: 'Cement IQ',
        detail: 'محتوى تعليمي ومعلومات عن أنواع الأسمنت واستخداماته.',
      },
      {
        index: '04',
        title: 'Technical AI Assistant',
        detail:
          'مساعد للوصول إلى المعلومات الفنية والإجابة عن استفسارات المستخدمين اعتمادًا على معلومات موثوقة.',
      },
    ],
    customerExperience: {
      segments: [
        {
          code: '01',
          title: 'B2C — Homeowners',
          summary: 'تجربة رقمية مخصصة للأفراد وأصحاب المنازل لتسهيل الوصول إلى المنتجات والمعلومات والخدمات المناسبة لاحتياجاتهم.',
        },
        {
          code: '02',
          title: 'B2B — Contractors & Companies',
          summary: 'تجربة رقمية مخصصة للمقاولين والشركات لمتابعة التوريد والمستندات الفنية وبيانات المشروعات بكفاءة.',
        },
        {
          code: '03',
          title: 'Distributor Experience',
          summary: 'تجربة رقمية موجهة للموزعين لتيسير متابعة طلبات التوريد والتواصل والدعم والخدمات.',
        },
        {
          code: '04',
          title: 'Al Mezan Admin',
          summary: 'واجهة إدارية رقمية داخل المنصة لتنظيم ومتابعة تجارب الشرائح المختلفة والخدمات المقدمة.',
        },
      ],
      enablers: [
        {
          title: 'Workspace',
          detail: 'مساحة رقمية لمتابعة طلبات التوريد وطلبات الدعم والمستندات الفنية.',
        },
        {
          title: 'Project Digital Passport',
          detail: 'مساحة رقمية لتجميع معلومات المشروع وبياناته في مكان واحد.',
        },
        {
          title: 'Tailored Access & Responsive UX',
          detail:
            'تسهيل الوصول إلى المنتجات والمعلومات والخدمات حسب احتياجات كل فئة، وتحسين تجربة المستخدم عبر واجهة سهلة الاستخدام ومتوافقة مع الأجهزة المختلفة.',
        },
      ],
    },
    proposedFeatures: [
      {
        number: '01',
        title: 'Project Digital Twin',
        example:
          'مقاول ينشئ ملفًا رقميًا لمشروع سكني يحتوي على بيانات المشروع ومراحل التنفيذ والمواد المستخدمة، ويرجع إليه لمتابعة حالة المشروع وتحديث بياناته.',
      },
      {
        number: '02',
        title: 'Sustainability & Carbon Calculator',
        example:
          'مهندس يجهز مشروعًا ويقارن بين اختيارات مختلفة من مواد البناء، ويستخدم الأداة لتقدير الانبعاثات الكربونية المرتبطة بالكميات والمواد المختارة لاتخاذ قرار أكثر وعيًا بالاستدامة.',
      },
      {
        number: '03',
        title: 'Smart Material Traceability',
        example:
          'شركة مقاولات استلمت شحنة أسمنت وتستخدم رقم التشغيلة أو QR Code للوصول إلى بيانات المنتج وتاريخ الشحنة والمستندات الفنية المرتبطة بها، حسب البيانات المتاحة.',
      },
      {
        number: '04',
        title: 'Predictive Project Alerts',
        subtitleNote: 'Project Risk Radar',
        example:
          'مقاول يسجل جدول توريد الأسمنت واحتياجات المشروع، وعند حدوث تأخير في موعد توريد مسجل أو تعارض بين الكميات المطلوبة والمتاحة تصله رسالة تنبيه للتصرف مبكرًا قبل تأثر سير العمل.',
      },
      {
        number: '05',
        title: 'Technical AI Assistant',
        example:
          'مهندس يحتاج معرفة الفرق بين الأسمنت المقاوم للكبريتات والأسمنت العادي، فيسأل المساعد عن الاستخدامات والخصائص والاختلافات ويحصل على إجابة مبنية على المراجع الفنية المعتمدة.',
      },
    ],
    sustainableDevelopment: [
      {
        heading: 'Responsible Material Awareness',
        detail: 'نشر محتوى توعوي حول الاستخدام المسؤول لمواد البناء.',
      },
      {
        heading: 'Sustainability & Carbon Calculator',
        detail:
          'توفير Sustainability & Carbon Calculator لمساعدة المستخدمين على فهم الأثر البيئي التقديري لاختياراتهم.',
      },
      {
        heading: 'Smart Selection & Waste Reduction',
        detail: 'تقديم معلومات تساعد العملاء على اختيار المواد المناسبة وتقليل الهدر.',
      },
      {
        heading: 'Embedded Platform Sustainability',
        detail: 'دمج مفاهيم الاستدامة ضمن المحتوى التعليمي والتجربة الرقمية للمنصة.',
      },
      {
        heading: 'Conscious Resource Decisions',
        detail: 'تشجيع اتخاذ قرارات أكثر وعيًا فيما يتعلق بالموارد ومواد البناء.',
      },
    ],
  },
  marketingChannels: [
    {
      channel: 'Website',
      role: 'المنصة الرقمية والخدمات التفاعلية.',
    },
    {
      channel: 'Facebook',
      role: 'الحملات الإعلانية والتواصل مع الجمهور.',
    },
    {
      channel: 'Instagram',
      role: 'المحتوى البصري والحملات الإبداعية.',
    },
    {
      channel: 'Video Content',
      role: 'شرح المنتجات والحلول والخدمات.',
    },
    {
      channel: 'Digital Campaigns',
      role: 'زيادة الوعي والتفاعل وجذب العملاء.',
    },
  ],
  socialMediaShowcase: {
    platforms: [
      {
        id: 'facebook' as const,
        name: 'Facebook',
        purposeEn: 'Brand Awareness & Customer Engagement',
        purposeAr: 'تعزيز الوعي بالعلامة التجارية والتفاعل مع العملاء والمقاولين.',
        ready: true,
      },
      {
        id: 'linkedin' as const,
        name: 'LinkedIn',
        purposeEn: 'Professional Networking & B2B Reach',
        purposeAr:
          'تعزيز الحضور المهني للميزان، والتواصل مع شركات البناء والمقاولين والمهندسين، وعرض المنتجات والمحتوى المرتبط بقطاع التشييد.',
        ready: true,
      },
      {
        id: 'youtube' as const,
        name: 'YouTube',
        purposeEn: 'Video Marketing & Product Awareness',
        purposeAr:
          'استخدام الفيديوهات لعرض منتجات أسمنت الميزان، وتقديم المحتوى الترويجي والتعريفي، وتعزيز وعي الجمهور بالعلامة التجارية ومنتجاتها.',
        ready: true,
      },
      {
        id: 'tiktok' as const,
        name: 'TikTok',
        purposeEn: 'Short-Form Video & Audience Engagement',
        purposeAr:
          'استخدام محتوى الفيديو القصير لتعزيز الوعي بعلامة أسمنت الميزان، وعرض المنتجات بطريقة جذابة، وزيادة التفاعل والوصول إلى الجمهور.',
        ready: true,
      },
    ],
    facebook: {
      platform: 'Facebook',
      pageName: 'Al-Meezan - الميزان',
      purposeEn: 'Brand Awareness & Customer Engagement',
      purposeAr: 'تعزيز الوعي بالعلامة التجارية والتفاعل مع العملاء والمقاولين.',
      pageUrl: 'https://www.facebook.com/profile.php?id=61594778905069',
      screenshots: [
        {
          id: 'fb-01',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.49_PM_592dda26.jpeg',
          title: 'اختيارك له وزن',
          date: 'Sept 21',
        },
        {
          id: 'fb-02',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.50_PM_cee28b0b.jpeg',
          title: 'نبني أساس... وتبدأ حياة',
          date: 'Sept 21',
        },
        {
          id: 'fb-03',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__2__981aa3c9.jpeg',
          title: 'خط منتجات أسمنت الميزان (5 أنواع)',
          date: 'Sept 26',
        },
        {
          id: 'fb-04',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__3__64dea105.jpeg',
          title: 'أسمنت الميزان.. اختيارك له وزن',
          date: 'Nov 9',
        },
        {
          id: 'fb-05',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__1__6f48e2de.jpeg',
          title: 'نبني أحلامك بأساس أقوى',
          date: 'Nov 9',
        },
        {
          id: 'fb-06',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM_a6f5c682.jpeg',
          title: 'اسمنت اكسترا مقاوم',
          date: 'Nov 9',
        },
        {
          id: 'fb-07',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__4__06f4f03f.jpeg',
          title: 'بناء أقوى.. مع أسمنت الميزان',
          date: 'Nov 9',
        },
        {
          id: 'fb-08',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__6__e0d8ddda.jpeg',
          title: 'لسه ما سمعتش كلام الحاج متولي؟',
          date: 'Nov 20',
        },
        {
          id: 'fb-09',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__5__60c7743c.jpeg',
          title: 'قوة، متانة، وجودة لا تساوم!',
          date: 'Nov 20',
        },
        {
          id: 'fb-10',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_6.59.51_PM__7__73e76b80.jpeg',
          title: 'تشكيلة منتجات أسمنت الميزان',
          date: 'Published Post',
        },
      ],
    },
    linkedin: {
      platform: 'LinkedIn',
      pageName: 'Al Mezan – الميزان',
      purposeEn: 'Professional Networking & B2B Reach',
      purposeAr:
        'تعزيز الحضور المهني للميزان، والتواصل مع شركات البناء والمقاولين والمهندسين، وعرض المنتجات والمحتوى المرتبط بقطاع التشييد.',
      pageUrl:
        'https://www.linkedin.com/company/al-mizan-%D8%A7%D9%84%D9%85%D9%8A%D8%B2%D8%A7%D9%86/posts/?feedView=all&viewAsMember=true',
      screenshots: [
        {
          id: 'li-01',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM_dda0cf30.jpeg',
          title: 'مقاومة للتشققات والإجهادات',
          date: 'Nov 21 · 6d',
        },
        {
          id: 'li-02',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.49_PM_3b6fa731.jpeg',
          title: 'طموح يعبر المسافات',
          date: '4d',
        },
        {
          id: 'li-03',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__1__d413d890.jpeg',
          title: 'العبها صح — التخطيط سر النجاح',
          date: 'Nov 21 · 6d',
        },
        {
          id: 'li-04',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__2__5da15a15.jpeg',
          title: 'ثبات اليوم أمان الغد',
          date: '6d',
        },
        {
          id: 'li-05',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__3__c9b5c3ef.jpeg',
          title: 'توازن مثالي بين القوة والتحمل',
          date: '6d',
        },
        {
          id: 'li-06',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__4__6f7ced3e.jpeg',
          title: 'من أساس قوي... لمستقبل أطول',
          date: '6d',
        },
        {
          id: 'li-07',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__5__64b3a816.jpeg',
          title: 'بناء أسرع.. بجودة أعلى',
          date: 'Nov 22 · 4d',
        },
        {
          id: 'li-08',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__6__f951d61e.jpeg',
          title: 'منتجات أسمنت الميزان لكل مشروع .. النوع المناسب',
          date: 'Nov 22 · 4d',
        },
        {
          id: 'li-09',
          src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.29.48_PM__7__2ed2f063.jpeg',
          title: 'من قلب الأرض نبني الحياة',
          date: '4d',
        },
      ],
    },
    youtube: {
      platform: 'YouTube',
      pageName: 'Al Mezan Cement – الميزان',
      purposeEn: 'Video Marketing & Product Awareness',
      purposeAr:
        'استخدام الفيديوهات لعرض منتجات أسمنت الميزان، وتقديم المحتوى الترويجي والتعريفي، وتعزيز وعي الجمهور بالعلامة التجارية ومنتجاتها.',
      pageUrl: 'https://www.youtube.com/@AlmezanCement',
      videos: [
        {
          id: 'yt-01',
          label: 'Video 01',
          src: '/assets/aistudio/chess_6ee74731.mp4',
          width: 1920,
          height: 1080,
          duration: '00:30',
          format: 'MP4 · 16:9 HD',
        },
        {
          id: 'yt-02',
          label: 'Video 02',
          src: '/assets/aistudio/youtube__at_8.30.11_PM_032f347f.mp4',
          width: 1920,
          height: 1080,
          duration: '00:40',
          format: 'MP4 · 16:9 HD',
        },
      ],
    },
    tiktok: {
      platform: 'TikTok',
      pageName: 'Al Mezan Cement – الميزان',
      purposeEn: 'Short-Form Video & Audience Engagement',
      purposeAr:
        'استخدام محتوى الفيديو القصير لتعزيز الوعي بعلامة أسمنت الميزان، وعرض المنتجات بطريقة جذابة، وزيادة التفاعل والوصول إلى الجمهور.',
      pageUrl: 'https://www.tiktok.com/@almezan_g3?is_from_webapp=1&sender_device=pc',
      videos: [
        {
          id: 'tt-01',
          label: 'Video 01',
          src: '/assets/aistudio/2_7ccb96e7.mp4',
          width: 1080,
          height: 1920,
          duration: '00:25',
          format: 'MP4 · 9:16 Vertical HD',
        },
        {
          id: 'tt-02',
          label: 'Video 02',
          src: '/assets/aistudio/1_7af8b457.mp4',
          width: 1280,
          height: 720,
          duration: '00:10',
          format: 'MP4 · 16:9 HD',
        },
      ],
    },
  },
  facebookCampaignResults: {
    paidCampaign: {
      campaignName: 'First campaign AI Meezan',
      reportingPeriod: '23–27 November 2026',
      screenshot:
        '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.59.49_PM_8304dae4.jpeg',
      primaryResult: {
        label: 'Messaging Conversations',
        labelAr: 'محادثات الرسائل المباشرة',
        value: '31',
      },
      kpis: [
        {
          label: 'Reach',
          labelAr: 'الوصول',
          value: '2,442',
          sublabel: 'Meta accounts reached',
          accent: 'default' as const,
        },
        {
          label: 'Impressions',
          labelAr: 'مرات الظهور',
          value: '3,485',
          sublabel: 'Total ad impressions',
          accent: 'default' as const,
        },
        {
          label: 'Amount Spent',
          labelAr: 'إجمالي الإنفاق',
          value: 'EGP 392.65',
          sublabel: 'Total campaign spend',
          accent: 'gold' as const,
        },
        {
          label: 'Cost per Result',
          labelAr: 'تكلفة المحادثة',
          value: 'EGP 12.67',
          sublabel: 'Per conversation',
          accent: 'gold' as const,
        },
      ],
    },
    pagePerformance: {
      pageName: 'Al-Meezan - الميزان',
      reportingPeriod: '23–27 November 2026',
      screenshot:
        '/assets/aistudio/WhatsApp_Image_2026-11-27_at_7.59.31_PM_6101609a.jpeg',
      heroMetrics: [
        {
          label: 'Views',
          labelAr: 'المشاهدات',
          value: '2.7K',
          growth: '+55.4%',
          sublabel: 'Total page & content views',
        },
        {
          label: 'Link Clicks',
          labelAr: 'نقرات الروابط',
          value: '156',
          growth: '+875%',
          sublabel: 'Facebook link clicks',
        },
      ],
      secondaryMetrics: [
        {
          label: 'Viewers',
          labelAr: 'المشاهدون',
          value: '1.3K',
          growth: '+58.3%',
          sublabel: 'Unique viewers reached',
        },
        {
          label: 'Visits',
          labelAr: 'زيارات الصفحة',
          value: '138',
          growth: '+200%',
          sublabel: 'Facebook page visits',
        },
        {
          label: 'Content Interactions',
          labelAr: 'التفاعلات',
          value: '40',
          growth: '+60%',
          sublabel: 'Total content interactions',
        },
        {
          label: 'Follows',
          labelAr: 'المتابعون الجدد',
          value: '11',
          growth: '+266.7%',
          sublabel: 'New Facebook follows',
        },
      ],
    },
  },
  linkedinCampaignResults: {
    pageName: 'Al Mezan – الميزان',
    reportingPeriod: 'October 27 – November 25, 2026',
    screenshot:
      '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.13.30_PM_8809d5fc.jpeg',
    verifiedMetrics: {
      impressions: {
        label: 'Organic Impressions',
        labelAr: 'مرات الظهور العضوي',
        value: '1,139',
        sublabel: 'Verified organic impressions',
      },
      growth: {
        label: 'Impressions Growth',
        labelAr: 'نمو مرات الظهور',
        value: '+14,137.5%',
        sublabel: 'Oct 27 – Nov 25, 2026',
      },
    },
    strategicHighlights: [
      {
        title: 'Brand Awareness',
        description:
          "Strengthening AL MEZAN's professional brand visibility.",
      },
      {
        title: 'Professional Networking',
        description:
          'Building connections with companies and construction professionals.',
      },
      {
        title: 'Business Development',
        description:
          'Supporting future business relationships and partnership opportunities.',
      },
    ],
  },
  facebookMessagesShowcase: {
    categoriesSummary: [
      'Price Inquiries',
      'Product Inquiries',
      'Location Inquiries',
      'General Customer Questions',
    ],
    conversations: [
      {
        id: 'msg-01',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.21_PM__1__2768442f.jpeg',
        width: 1099,
        height: 695,
        category: 'Price & Product Inquiries',
        summaryAr: 'استفسار عن سعر الطن ووزن الشيكارة',
        timestamp: 'Tue 14:44',
        masks: [
          { x: 1, y: 2, w: 21, h: 8.5 },
          { x: 40, y: 27, w: 12, h: 4 },
          { x: 64.5, y: 31.5, w: 13.5, h: 4.5, tone: 'blue' as const },
          { x: 1, y: 37.5, w: 3.5, h: 5.5 },
        ],
      },
      {
        id: 'msg-02',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.21_PM__2__f10497a6.jpeg',
        width: 1069,
        height: 692,
        category: 'General Customer Questions',
        summaryAr: 'طلب التواصل مع إدارة المشتريات والتعاون',
        timestamp: 'Mon 11:09',
        masks: [
          { x: 0.5, y: 1.5, w: 20, h: 8.5 },
          { x: 0.3, y: 21, w: 3.5, h: 27 },
          { x: 74.5, y: 26.2, w: 14.5, h: 4.2 },
        ],
      },
      {
        id: 'msg-03',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.21_PM__3__70b71474.jpeg',
        width: 1065,
        height: 693,
        category: 'Price & Location Inquiries',
        summaryAr: 'استفسار عن السعر وموقع الشركة',
        timestamp: 'Tue 14:37',
        masks: [
          { x: 0.5, y: 1.5, w: 20, h: 8.5 },
          { x: 0.5, y: 26, w: 3.5, h: 14 },
          { x: 0.5, y: 74, w: 3.5, h: 6 },
          { x: 42.5, y: 48.5, w: 9, h: 4 },
          { x: 72.5, y: 20.5, w: 7, h: 4.5, tone: 'blue' as const },
          { x: 72.5, y: 53.5, w: 7, h: 4.5, tone: 'blue' as const },
        ],
      },
      {
        id: 'msg-04',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.21_PM_65ab37b2.jpeg',
        width: 860,
        height: 698,
        category: 'Price Inquiries',
        summaryAr: 'استفسار مباشر عن سعر الطن',
        timestamp: 'Mon 05:29',
        masks: [
          { x: 1, y: 1.5, w: 22, h: 8.5 },
          { x: 41.5, y: 27, w: 9, h: 4 },
          { x: 64.5, y: 31.5, w: 6, h: 4.5, tone: 'blue' as const },
          { x: 1, y: 37.5, w: 4, h: 6 },
        ],
      },
      {
        id: 'msg-05',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.22_PM__1__03c125de.jpeg',
        width: 1067,
        height: 685,
        category: 'Price Inquiries',
        summaryAr: 'سؤال: بكم سعر الطن',
        timestamp: 'Tue 17:34',
        masks: [
          { x: 0.5, y: 1.5, w: 22, h: 8.5 },
          { x: 40, y: 26.5, w: 12, h: 4 },
          { x: 64.5, y: 31, w: 12, h: 4.5, tone: 'blue' as const },
          { x: 0.3, y: 37, w: 3.5, h: 5.5 },
        ],
      },
      {
        id: 'msg-06',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.22_PM__2__2b5d0296.jpeg',
        width: 1068,
        height: 688,
        category: 'General Customer Questions',
        summaryAr: 'رسالة ترحيبية أولية (مساء الخير)',
        timestamp: 'Wed 13:29',
        masks: [
          { x: 0.5, y: 1.5, w: 20, h: 8 },
          { x: 0.5, y: 17, w: 3.5, h: 5 },
        ],
      },
      {
        id: 'msg-07',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.22_PM__3__6399f21a.jpeg',
        width: 1055,
        height: 287,
        category: 'General Customer Questions',
        summaryAr: 'استفسار عن جهة التواصل المسؤولة بالشركة',
        timestamp: 'Tue 22:22',
        masks: [
          { x: 2, y: 1, w: 20, h: 20 },
          { x: 44, y: 61, w: 9.5, h: 8 },
          { x: 70.5, y: 71, w: 7, h: 9, tone: 'blue' as const },
          { x: 2, y: 86, w: 4, h: 13 },
        ],
      },
      {
        id: 'msg-08',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.22_PM__4__b179f396.jpeg',
        width: 1600,
        height: 858,
        category: 'Price, Product & Location Inquiries',
        summaryAr: 'صندوق الوارد: سعر الطن، المنتجات، والموقع',
        timestamp: 'Tue 11:05',
        masks: [
          { x: 4.3, y: 43, w: 3.3, h: 55 },
          { x: 7.7, y: 46.8, w: 12.5, h: 2.7 },
          { x: 7.7, y: 54.8, w: 12.5, h: 2.7 },
          { x: 7.7, y: 62.6, w: 12.5, h: 2.8 },
          { x: 7.7, y: 70.3, w: 12.5, h: 2.8 },
          { x: 7.7, y: 78.1, w: 12.5, h: 2.8 },
          { x: 7.7, y: 85.9, w: 12.5, h: 2.8 },
          { x: 7.7, y: 93.6, w: 12.5, h: 2.8 },
          { x: 27.5, y: 20.5, w: 14, h: 6.5 },
          { x: 56.5, y: 40.3, w: 5.5, h: 3.2 },
          { x: 74.8, y: 44.3, w: 4.5, h: 3.6, tone: 'blue' as const },
          { x: 27.5, y: 49.5, w: 2.5, h: 4.5 },
        ],
      },
      {
        id: 'msg-09',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.25.22_PM_69ec1ab1.jpeg',
        width: 1073,
        height: 679,
        category: 'Price & Product Inquiries',
        summaryAr: 'طلب تفاصيل المنتجات والأسعار',
        timestamp: 'Mon 21:29',
        masks: [
          { x: 0.5, y: 1.5, w: 21, h: 8.5 },
          { x: 39.5, y: 26, w: 12, h: 4 },
          { x: 61.2, y: 30, w: 12, h: 4.5, tone: 'blue' as const },
          { x: 0.3, y: 36.5, w: 3.5, h: 5.5 },
        ],
      },
    ],
  },
  performanceIndicators: [
    {
      index: '01',
      title: 'Brand Awareness',
      description: 'قياس مدى وصول الإعلانات وانتشار اسم Al Mezan.',
    },
    {
      index: '02',
      title: 'Engagement Rate',
      description:
        'قياس التفاعل مع المحتوى من خلال Likes وComments وShares مقارنة بعدد المشاهدات أو الأشخاص الذين وصل إليهم المحتوى.',
    },
    {
      index: '03',
      title: 'Website Traffic',
      description: 'متابعة عدد زوار الموقع والصفحات الأكثر زيارة ومصادر دخول المستخدمين.',
    },
    {
      index: '04',
      title: 'Feature Usage',
      description:
        'متابعة عدد المستخدمين الذين يستعملون أدوات مثل Smart Cement Selector وCement Calculator.',
    },
    {
      index: '05',
      title: 'Customer Inquiries',
      description:
        'قياس استفسارات العملاء وطلبات المعلومات المتعلقة بالمنتجات وخدمات التوريد.',
    },
    {
      index: '06',
      title: 'Customer Satisfaction',
      description:
        'تقييم سهولة استخدام المنصة وجودة المعلومات ومدى رضا العملاء عن التجربة.',
    },
  ],
  competitiveAdvantages: [
    {
      index: '01',
      title: 'Integrated Digital Construction Platform',
      description:
        'جمع اختيار الأسمنت وحساب الاحتياجات ومتابعة طلبات التوريد والدعم في مكان واحد.',
    },
    {
      index: '02',
      title: 'Smart Construction Tools',
      description:
        'استخدام Smart Cement Selector وCement Calculator لمساعدة المستخدمين في اختيار الأسمنت وتقدير الكميات.',
    },
    {
      index: '03',
      title: 'Project-Centered Digital Services',
      description:
        'استخدام Project Digital Passport وProject Digital Twin لتجميع بيانات المشروع ومتابعتها رقميًا.',
    },
    {
      index: '04',
      title: 'Intelligent Technical Support',
      description:
        'استخدام Technical AI Assistant لتقديم معلومات فنية مدعومة بالمراجع المعتمدة.',
    },
    {
      index: '05',
      title: 'Innovation & Sustainability',
      description:
        'استخدام Sustainability & Carbon Calculator وPredictive Project Alerts لدعم القرارات الأكثر وعيًا والتنبيه إلى بعض المخاطر المحتملة في المشروع.',
    },
  ],
  implementation: {
    timeline: [
      {
        month: 'Month 1',
        title: 'Planning & Preparation',
        detail:
          'أبحاث السوق وتحليل المنافسين وتحديد شرائح العملاء واعتماد مكانة العلامة التجارية وإعداد الخطط التسويقية وخطة المحتوى.',
      },
      {
        month: 'Month 2',
        title: 'Platform Design & Development',
        detail:
          'تطوير هيكل الموقع وتصميم التجارب الأربع للمنصة وتجهيز الواجهة الرقمية الرئيسية.',
      },
      {
        month: 'Month 3',
        title: 'Core Features',
        detail:
          'تنفيذ Smart Cement Selector وCement Calculator وCement IQ وProject Digital Passport والخدمات الأساسية للعملاء.',
      },
      {
        month: 'Month 4',
        title: 'Marketing Launch',
        detail:
          'إطلاق الموقع والتعريف بالحضور الرقمي للعلامة التجارية ونشر حملات SCAMPER وبدء الأنشطة الإعلانية على Facebook وInstagram.',
      },
      {
        month: 'Month 5',
        title: 'Advanced Features & Expansion',
        detail:
          'العمل على Project Digital Twin وSmart Material Traceability وPredictive Project Alerts وSustainability & Carbon Calculator وTechnical AI Assistant.',
      },
      {
        month: 'Month 6',
        title: 'Evaluation & Optimization',
        detail:
          'تقييم أداء الحملات ومتابعة زيارات الموقع ومعدلات استخدام الخصائص وجمع آراء العملاء وتحسين المنصة والأنشطة التسويقية.',
      },
    ],
    budgetAllocation: [
      { category: 'Digital Platform Design & Development', percent: 30 },
      { category: 'Digital Marketing & Advertising', percent: 25 },
      { category: 'Creative Content Production', percent: 15 },
      { category: 'Technology & Innovation', percent: 15 },
      { category: 'Market Research & Competitor Analysis', percent: 5 },
      { category: 'Performance Measurement & Evaluation', percent: 5 },
      { category: 'Contingency Budget', percent: 5 },
    ],
    budgetPriorities: [
      'تطوير المنصة الرقمية وتجارب المستخدم الرئيسية والخصائص الأساسية.',
      'استخدام التسويق الرقمي والإعلانات لزيادة الوعي والوصول إلى الجمهور المستهدف وجذب استفسارات العملاء.',
      'إنتاج المحتوى البصري والفيديوهات والحملات الإبداعية.',
      'تخصيص موارد للتكنولوجيا والخصائص المتقدمة والتكاملات التقنية.',
      'متابعة المنافسين وتحليل نتائج الحملات وقياس تفاعل العملاء.',
      'الاحتفاظ بميزانية احتياطية للمصروفات غير المتوقعة والاحتياجات التقنية الإضافية.',
    ],
    implementationPriorities: [
      {
        index: '01',
        title: 'Building Foundation',
        detail: 'بناء المنصة الرقمية وإطلاق أدواتها الأساسية وتجارب العملاء الرئيسية.',
      },
      {
        index: '02',
        title: 'Launch & Engagement',
        detail: 'تقديم المنصة للسوق من خلال الحملات الإبداعية والتسويق الرقمي الموجه.',
      },
      {
        index: '03',
        title: 'Expansion & Optimization',
        detail: 'تطوير الخصائص المتقدمة وتقييم الأداء وتحسين تجربة العملاء باستمرار.',
      },
    ],
    planningDisclaimer:
      'ملحوظة تقديرية: الجدول الزمني الممتد لستة أشهر ونسب توزيع الميزانية تمثل تقديرات تخطيطية مقترحة وليست التزامات مؤكدة أو مصروفات فعلية، ويتم تعديل الخطة النهائية وفق الموارد المتاحة وعروض الموردين والمتطلبات التقنية وقدرات الشركة.',
  },
  recommendations: {
    sectionTitle: 'HOW WE CAN IMPROVE – RECOMMENDATIONS',
    slides: {
      contentStrategy: {
        title: 'Content Strategy',
        subtitle: 'Make Every Post Valuable',
        items: [
          {
            index: '01',
            heading: 'Educate Before You Sell',
            description:
              'تقديم محتوى تعليمي يوضح أنواع الأسمنت واستخدامات كل نوع، ويساعد العميل على اختيار المنتج المناسب لاحتياجاته.',
            highlightPhrase: 'محتوى تعليمي يوضح أنواع الأسمنت',
            icon: 'book-open',
          },
          {
            index: '02',
            heading: 'Turn Questions into Content',
            description:
              'تحويل أسئلة العملاء الحقيقية عن الأسعار والتوافر ومواقع البيع إلى منشورات وفيديوهات مفيدة تجيب عن احتياجات الجمهور.',
            highlightPhrase: 'أسئلة العملاء الحقيقية',
            icon: 'message-square',
          },
          {
            index: '03',
            heading: 'Show the Real Product',
            description:
              'استخدام فيديوهات من مواقع البناء وعرض المنتجات في مواقف عملية لزيادة ثقة الجمهور وتعزيز مصداقية العلامة التجارية.',
            highlightPhrase: 'فيديوهات من مواقع البناء',
            icon: 'video',
          },
        ],
        expectedImpact:
          'زيادة وعي الجمهور بمنتجات أسمنت الميزان وتحويل المحتوى من مجرد وسيلة للترويج إلى مصدر للمعلومات والثقة.',
        expectedImpactHighlight: 'مصدر للمعلومات والثقة',
      },
      productImprovement: {
        title: 'Product Improvement',
        subtitle: 'Turn Products into Solutions',
        items: [
          {
            index: '01',
            heading: 'Smarter Product Selection',
            description:
              'الترويج لأداة Smart Selector لمساعدة العملاء في اختيار نوع الأسمنت المناسب لطبيعة مشروعاتهم واحتياجاتهم الإنشائية.',
            highlightPhrase: 'اختيار نوع الأسمنت المناسب',
            icon: 'compass',
          },
          {
            index: '02',
            heading: 'Simplify Project Planning',
            description:
              'إبراز Build Calculator لمساعدة العملاء في تقدير احتياجاتهم من الأسمنت قبل بدء التنفيذ وتقليل صعوبة التخطيط.',
            highlightPhrase: 'تقدير احتياجاتهم من الأسمنت',
            icon: 'calculator',
          },
          {
            index: '03',
            heading: 'Build Product Confidence',
            description:
              'تقديم معلومات ومواصفات المنتجات من خلال Technical Hub وDigital Product Passport لتعزيز ثقة العملاء وتسهيل الوصول إلى المعلومات الفنية.',
            highlightPhrase: 'لتعزيز ثقة العملاء وتسهيل الوصول إلى المعلومات الفنية',
            icon: 'shield-check',
          },
        ],
        expectedImpact:
          'تعزيز القيمة المقدمة للعملاء وتحويل أسمنت الميزان من مجرد مورد للأسمنت إلى منصة تقدم حلولًا رقمية تدعم قرارات البناء.',
        expectedImpactHighlight: 'منصة تقدم حلولًا رقمية تدعم قرارات البناء',
      },
      marketingBudget: {
        title: 'Marketing Budget',
        subtitle: 'Invest Smarter, Grow Further',
        items: [
          {
            index: '01',
            heading: 'Scale What Works',
            description:
              'زيادة الاستثمار تدريجيًا في الإعلانات التي تحقق أفضل نتائج فعلية، بناءً على بيانات الأداء وليس التوقعات فقط.',
            highlightPhrase: 'بيانات الأداء وليس التوقعات فقط',
            icon: 'trending-up',
          },
          {
            index: '02',
            heading: 'Test Before Expanding',
            description:
              'تجربة أكثر من تصميم ورسالة إعلانية وجمهور مستهدف باستخدام ميزانيات محدودة قبل اتخاذ قرار بزيادة الإنفاق.',
            highlightPhrase: 'باستخدام ميزانيات محدودة',
            icon: 'flask-conical',
          },
          {
            index: '03',
            heading: 'Focus on Valuable Results',
            description:
              'التركيز على استفسارات العملاء وزيارات الموقع والنقرات بدلًا من الاعتماد على عدد المشاهدات والوصول فقط.',
            highlightPhrase: 'استفسارات العملاء وزيارات الموقع والنقرات',
            icon: 'target',
          },
        ],
        benchmark: {
          title: 'Current Campaign Benchmark',
          disclaimerAr:
            'نتائج فعلية سابقة من حملة Facebook (مرجع تاريخي للأداء وليست أهدافًا مستقبلية أو نتائج مضمونة).',
          metrics: [
            { value: '31', labelAr: 'محادثة على Facebook' },
            { value: '12.67', labelAr: 'جنيه مصري · متوسط تكلفة المحادثة' },
          ],
        },
        expectedImpact:
          'تحسين كفاءة الإنفاق الإعلاني وتوجيه الميزانية نحو الأنشطة الأكثر قدرة على جذب العملاء وتحقيق نتائج قابلة للقياس.',
        expectedImpactHighlight: 'نتائج قابلة للقياس',
      },
      customerEngagement: {
        title: 'Customer Engagement',
        subtitle: 'Every Inquiry Is an Opportunity',
        items: [
          {
            index: '01',
            heading: 'Respond with Value',
            description:
              'تقديم ردود واضحة وسريعة على استفسارات العملاء المتعلقة بالأسعار والمنتجات والتوافر ومواقع البيع.',
            highlightPhrase: 'ردود واضحة وسريعة',
            icon: 'message-square',
          },
          {
            index: '02',
            heading: 'Connect Digital to Real Support',
            description:
              'توجيه العملاء من صفحات التواصل الاجتماعي إلى الموقع الإلكتروني للاستفادة من الأدوات والخدمات الرقمية والحصول على دعم أفضل.',
            highlightPhrase: 'للاستفادة من الأدوات والخدمات الرقمية',
            icon: 'globe',
          },
          {
            index: '03',
            heading: 'Build Customer Trust',
            description:
              'متابعة استفسارات العملاء وفهم احتياجاتهم، وتحويل التواصل إلى علاقة مستمرة تدعم ثقة العملاء بالعلامة التجارية.',
            highlightPhrase: 'علاقة مستمرة تدعم ثقة العملاء',
            icon: 'handshake',
          },
        ],
        expectedImpact:
          'تحسين تجربة العملاء وبناء علاقات طويلة الأمد، مع زيادة فرص تحويل الاستفسارات إلى فرص بيع حقيقية دون افتراض أن كل استفسار يمثل عملية شراء.',
        expectedImpactHighlight: 'علاقات طويلة الأمد',
      },
      performanceTracking: {
        title: 'Performance Tracking & Optimization',
        subtitle: 'Measure. Learn. Improve.',
        items: [
          {
            index: '01',
            heading: 'Track Every Platform',
            description:
              'متابعة أداء Facebook وLinkedIn وYouTube وTikTok بشكل دوري، باستخدام مؤشرات مناسبة لطبيعة كل منصة.',
            highlightPhrase: 'مؤشرات مناسبة لطبيعة كل منصة',
            icon: 'bar-chart-3',
          },
          {
            index: '02',
            heading: 'Understand What Works',
            description:
              'مقارنة أداء أنواع المحتوى والحملات لتحديد أكثر الأساليب فعالية والجمهور الأكثر استجابة.',
            highlightPhrase: 'أكثر الأساليب فعالية والجمهور الأكثر استجابة',
            icon: 'pie-chart',
          },
          {
            index: '03',
            heading: 'Connect Marketing to Business',
            description:
              'ربط نتائج التسويق بزيارات الموقع والنقرات واستفادة العملاء من الخدمات الرقمية الموجودة في منصة AL MEZAN.',
            highlightPhrase: 'ربط نتائج التسويق بزيارات الموقع والنقرات',
            icon: 'arrow-up-right',
          },
        ],
        expectedImpact:
          'اتخاذ قرارات تسويقية مبنية على البيانات، وتحسين الأداء باستمرار وربط الأنشطة التسويقية بأهداف المشروع التجارية.',
        expectedImpactHighlight: 'قرارات تسويقية مبنية على البيانات',
      },
    } satisfies Record<RecommendationSlideKey, RecommendationSlideContent>,
  },
  campaignPlanning: {
    sectionTitle: 'CAMPAIGN PLANNING',
    objectives: {
      title: 'Campaign Objectives',
      subtitle: 'Choosing the Right Objective for Every Marketing Goal',
      engagement: {
        title: 'Engagement Campaign',
        points: [
          'هدفها تشجيع الجمهور على التفاعل مع محتوى أسمنت الميزان من خلال الإعجابات والتعليقات والمشاركات والرسائل.',
          'تساعدنا على فهم اهتمامات الجمهور واحتياجاته، وبناء علاقة أقوى مع العملاء المحتملين.',
          'مناسبة عندما يكون الهدف هو زيادة التواصل والتفاعل مع العلامة التجارية.',
        ],
      },
      views: {
        title: 'Views Campaign',
        points: [
          'هدفها زيادة عدد الأشخاص الذين يشاهدون الفيديوهات والمحتوى المرئي.',
          'تساعد في نشر الوعي بعلامة أسمنت الميزان وتعريف الجمهور بالمنتجات والخدمات.',
          'مناسبة عندما يكون الهدف هو توسيع نطاق الوصول وتعريف جمهور جديد بالعلامة التجارية.',
        ],
      },
      strategy: {
        title: 'Our Strategy',
        points: [
          'نستخدم حملات Engagement لبناء التفاعل وفهم احتياجات العملاء.',
          'نستخدم حملات Views لتوسيع الانتشار وتعزيز الوعي بالعلامة التجارية.',
          'الجمع بين الهدفين يساعدنا على تحقيق توازن بين الوصول للجمهور وتحفيزه على التفاعل.',
        ],
      },
    },
    actualCampaign: {
      title: 'Actual Campaign',
      subtitle: 'Our First Advertising Experience',
      specs: [
        {
          label: 'Campaign Objective',
          value: 'Engagement',
          labelAr: 'هدف الحملة الفعلي',
        },
        {
          label: 'Duration',
          value: '7 Days',
          labelAr: 'مدة التشغيل',
        },
        {
          label: 'Lifetime Budget',
          value: 'EGP 700',
          labelAr: 'الميزانية الإجمالية',
        },
        {
          label: 'Average Daily Budget',
          value: 'EGP 100',
          labelAr: 'متوسط الإنفاق اليومي',
        },
      ],
      approach:
        'بدأنا بتجربة إعلانية بميزانية محدودة لمدة أسبوع، بهدف اختبار استجابة الجمهور للمحتوى الإعلاني وقياس قدرته على جذب الاهتمام والتفاعل.',
      learnings: [
        'التجربة الأولية تساعدنا على فهم استجابة الجمهور للإعلانات.',
        'توفر أساسًا عمليًا لتطوير المحتوى والحملات القادمة.',
        'تساعدنا على اتخاذ قرارات تسويقية أفضل قبل زيادة الميزانية.',
      ],
    },
    proposedCampaign: {
      title: 'Proposed Campaign Plan',
      subtitle: 'From Testing to Strategic Growth',
      details: [
        {
          label: 'Campaign Objectives',
          value: 'Engagement & Views',
          labelAr: 'أهداف مقترحة',
        },
        {
          label: 'Duration',
          value: '30 Days',
          labelAr: 'مدة مقترحة',
        },
        {
          label: 'Lifetime Budget',
          value: 'EGP 3,000',
          labelAr: 'ميزانية إجمالية مقترحة',
        },
        {
          label: 'Average Daily Budget',
          value: 'EGP 100',
          labelAr: 'متوسط يومي مقترح',
        },
      ],
      allocation: [
        {
          name: 'Engagement',
          percent: 60,
          amount: 'EGP 1,800',
          tone: 'gold' as const,
        },
        {
          name: 'Views',
          percent: 40,
          amount: 'EGP 1,200',
          tone: 'blue' as const,
        },
      ],
      whyAllocation: [
        'تخصيص 60% للتفاعل يساعدنا على تشجيع الجمهور على التواصل والتفاعل مع المحتوى وزيادة فرص الحصول على استفسارات.',
        'تخصيص 40% للمشاهدات يساعدنا على نشر فيديوهات المنتجات وتعزيز الوعي بعلامة أسمنت الميزان والوصول إلى جمهور أوسع.',
      ],
      optimizationStrategy: [
        'متابعة أداء الحملتين بشكل مستمر.',
        'مقارنة تكلفة النتائج وجودة التفاعل.',
        'تقييم أداء المحتوى الإعلاني والجمهور المستهدف.',
        'إعادة توزيع الميزانية عند الحاجة بناءً على النتائج الفعلية.',
      ],
      proposalDisclaimerAr:
        'خطة حملة مقترحة للتوسع المستقبلي (ليست حملة منفذة حاليًا، وتمثل الميزانية وتوزيعها تقديرات تخطيطية قابلة للتعديل وفق الأداء الفعلي).',
    },
    targeting: {
      title: 'Target Audience & Geographic Targeting',
      subtitle: 'Reaching the Right Audience',
      pillars: [
        {
          index: '01',
          heading: 'Construction-Focused Audience',
          description:
            'استهداف الجمهور المهتم بالبناء والتشييد ومواد البناء والأسمنت.',
        },
        {
          index: '02',
          heading: 'Focused Geographic Areas',
          description:
            'التركيز على مناطق جغرافية محددة بدلًا من توزيع الميزانية على نطاق واسع دون هدف.',
        },
        {
          index: '03',
          heading: 'Distribution-Aligned Coverage',
          description:
            'اختيار المناطق وفقًا لنطاق التوزيع والتغطية الفعلية لأسمنت الميزان.',
        },
      ],
    },
    optimization: {
      title: 'Campaign Optimization',
      subtitle: 'Measure. Learn. Improve.',
      steps: [
        {
          index: '01',
          heading: 'Performance Monitoring',
          description: 'متابعة المشاهدات والتفاعل والرسائل وتكلفة النتيجة.',
          stageTag: 'Stage 01 · Measure',
        },
        {
          index: '02',
          heading: 'Content Testing',
          description:
            'تجربة أكثر من تصميم أو فيديو أو رسالة إعلانية لمعرفة الأفضل أداءً.',
          stageTag: 'Stage 02 · Test',
        },
        {
          index: '03',
          heading: 'Audience Comparison',
          description: 'مقارنة استجابة الجمهور في المناطق المستهدفة.',
          stageTag: 'Stage 03 · Compare',
        },
        {
          index: '04',
          heading: 'Budget Optimization',
          description:
            'توجيه الميزانية تدريجيًا نحو الإعلانات والأهداف التي تحقق نتائج أفضل.',
          stageTag: 'Stage 04 · Allocate',
        },
        {
          index: '05',
          heading: 'Continuous Improvement',
          description: 'استخدام البيانات الفعلية لتطوير الحملات التالية.',
          stageTag: 'Stage 05 · Improve',
        },
      ],
    },
  },
  digitalPlatform: {
    sectionTitle: 'AL MEZAN DIGITAL PLATFORM',
    landingPageUrl: 'https://almezan-cement-landpage.vercel.app/',
    mainWebsiteUrl: 'https://almezan-final.vercel.app/',
    screenshots: {
      landingHero: '/assets/platform/landing_hero.png',
      landingSection2: '/assets/platform/landing_section2.png',
      landingSection3: '/assets/platform/landing_section3.png',
      websiteHome: '/assets/platform/website_home.png',
      websiteSelector: '/assets/platform/website_selector.png',
      websiteCalculator: '/assets/platform/website_calculator.png',
      websiteTechnical: '/assets/platform/website_technical.png',
    },
    landingShowcase: {
      title: 'Landing Page Showcase',
      subtitle: 'Visual Presentation Only',
      captionAr:
        'استعراض بصري لواجهة صفحة الهبوط التعريفية لأسمنت الميزان (Landing Page) وهويتها البصرية المستقلة عن المنصة الرئيسية.',
    },
    overview: {
      title: 'Digital Platform Overview',
      subtitle: 'One Platform. Two Customer Experiences.',
      adaptiveNoteAr:
        'تتكيف منصة AL MEZAN الرقمية بأدواتها وخدماتها لتلبية الاحتياجات المختلفة لكل فئة من العملاء، من الاختيار الميسر للأفراد إلى الأدوات الفنية والتشغيلية للمحترفين.',
      b2c: {
        title: 'B2C — Individual Customers',
        tag: 'Guided & Accessible Experience',
        description:
          'الأفراد وأصحاب المنازل والعملاء الذين يحتاجون إلى اختيار الأسمنت المناسب، وتقدير احتياجات البناء، وفهم المنتجات والوصول إلى خدمات الشركة بسهولة.',
      },
      b2b: {
        title: 'B2B — Business & Construction Professionals',
        tag: 'Technical & Operational Experience',
        description:
          'المقاولون والشركات والمطورون والمهندسون الذين يحتاجون إلى أدوات فنية وتشغيلية تساعدهم على إدارة المشاريع واتخاذ القرارات ومتابعة احتياجات التوريد.',
      },
    },
    b2cSlide: {
      title: 'B2C: Making Construction Easier',
      subtitle: 'From Choosing Cement to Planning Your Build',
      features: [
        {
          index: '01',
          heading: 'Smart Selector',
          problem: 'صعوبة تحديد نوع الأسمنت المناسب للاستخدام.',
          solution:
            'أداة تساعد العميل على اختيار الأسمنت بناءً على احتياجاته وطبيعة الاستخدام.',
          benefit:
            'تقليل الحيرة ومساعدة العميل على اتخاذ قرار اختيار أكثر ملاءمة.',
        },
        {
          index: '02',
          heading: 'Build Calculator',
          problem: 'صعوبة تقدير كمية الأسمنت المطلوبة للمشروع.',
          solution: 'أداة لحساب وتقدير احتياجات البناء.',
          benefit: 'مساعدة العميل على التخطيط بشكل أوضح وتقدير احتياجاته.',
        },
        {
          index: '03',
          heading: 'Cement IQ & Cement 101',
          problem: 'نقص المعلومات حول أنواع الأسمنت واستخداماته.',
          solution: 'محتوى تعليمي ومعلومات فنية مبسطة.',
          benefit: 'زيادة فهم العميل للمنتجات ومساعدته على الاختيار بثقة أكبر.',
        },
        {
          index: '04',
          heading: 'Buy / Request',
          problem: 'صعوبة الوصول إلى الشركة لطلب المنتجات أو الاستفسار عنها.',
          solution: 'تسهيل إرسال طلبات الشراء أو الاستفسارات.',
          benefit: 'توفير طريقة أسهل للتواصل مع الشركة.',
        },
      ],
      valueSummary:
        'بنساعد العميل على فهم المنتجات، اختيار الأسمنت المناسب، تقدير احتياجاته، والوصول لخدمات الشركة من خلال تجربة رقمية أسهل.',
    },
    b2bSlide: {
      title: 'B2B: Smarter Project Management',
      subtitle: 'From Project Planning to Execution',
      features: [
        {
          index: '01',
          heading: 'Professional Selector',
          description:
            'يساعد المهندسين والمحترفين على اختيار الأسمنت وفقًا للمتطلبات الفنية للمشروع.',
        },
        {
          index: '02',
          heading: 'Project Workspace',
          description:
            'يجمع معلومات المشروع وأدواته المختلفة في مساحة عمل واحدة أكثر تنظيمًا.',
        },
        {
          index: '03',
          heading: 'Risk Radar',
          description: 'يساعد على التعرف على المخاطر المحتملة ومتابعتها.',
        },
        {
          index: '04',
          heading: 'What-If Simulator',
          description:
            'يساعد على مقارنة السيناريوهات والبدائل المختلفة قبل اتخاذ القرار.',
        },
        {
          index: '05',
          heading: 'Supply & Orders',
          description: 'يسهل تنظيم ومتابعة طلبات واحتياجات التوريد.',
        },
        {
          index: '06',
          heading: 'Quality Passport',
          description:
            'يوفر وصولًا منظمًا إلى معلومات المنتج وبيانات الجودة.',
        },
        {
          index: '07',
          heading: 'Technical Hub',
          description:
            'يجمع المراجع والوثائق والمعلومات الفنية في مكان واحد.',
        },
        {
          index: '08',
          heading: 'Site Support',
          description:
            'يسهل الوصول إلى المساعدة والدعم الفني المرتبط باحتياجات الموقع.',
        },
        {
          index: '09',
          heading: 'Company Dashboard',
          description:
            'يوفر رؤية منظمة لأنشطة الشركة والمشاريع والبيانات المرتبطة بها.',
        },
      ],
      valueSummary:
        'بنوفر للمحترفين والشركات أدوات رقمية تساعدهم على تنظيم المشاريع، تحسين القرارات الفنية، ومتابعة احتياجاتهم التشغيلية والتوريدية.',
    },
    valueSlide: {
      title: 'The Value We Create',
      subtitle: 'More Than Cement. A Complete Digital Experience.',
      groups: [
        {
          key: 'b2c' as const,
          index: '01',
          heading: 'For B2C',
          subheading: 'Individual Customers & Homeowners',
          points: [
            'تجربة أسهل في اختيار الأسمنت.',
            'معلومات أوضح عن المنتجات واستخداماتها.',
            'مساعدة في تقدير احتياجات البناء.',
            'سهولة الوصول إلى خدمات الشركة.',
          ],
        },
        {
          key: 'b2b' as const,
          index: '02',
          heading: 'For B2B',
          subheading: 'Contractors, Engineers & Companies',
          points: [
            'تنظيم أفضل لمعلومات المشاريع.',
            'دعم القرارات الفنية.',
            'سهولة الوصول إلى الأدوات والمراجع الفنية.',
            'متابعة أكثر تنظيمًا للطلبات والتوريدات.',
          ],
        },
        {
          key: 'mezan' as const,
          index: '03',
          heading: 'For AL MEZAN',
          subheading: 'Brand Trust & Ecosystem Value',
          points: [
            'تعزيز ثقة العملاء في العلامة التجارية.',
            'تحسين تجربة التعامل مع الشركة.',
            'تقديم قيمة إضافية تتجاوز بيع الأسمنت.',
            'بناء علاقات طويلة الأمد مع الأفراد والشركات.',
          ],
        },
      ],
    },
    exploreSlide: {
      title: 'Explore AL MEZAN',
      subtitle: 'Discover Our Digital Experience',
      platforms: [
        {
          id: 'landing-page' as const,
          index: '01',
          label: 'Landing Page',
          badge: 'Brand Visual Gateway',
          url: 'https://almezan-cement-landpage.vercel.app/',
          description:
            'اكتشف علامة أسمنت الميزان وتعرّف على هويتها وتجربتها الرقمية.',
          screenshot: '/assets/platform/landing_hero.png',
          ctaLabel: 'Open Landing Page',
        },
        {
          id: 'main-website' as const,
          index: '02',
          label: 'Main Website',
          badge: 'B2C & B2B Digital Platform',
          url: 'https://almezan-final.vercel.app/',
          description:
            'استكشف المنصة الرقمية وجرب الأدوات والخدمات المصممة للعملاء الأفراد والمحترفين.',
          screenshot: '/assets/platform/website_home.png',
          ctaLabel: 'Open Main Website',
        },
      ],
    },
  },
};

export const ORIGINAL_SLIDES: SlideDefinition[] = [
  {
    id: 1,
    number: '01',
    chapter: 'introduction',
    chapterLabel: 'Project Name',
    title: 'AL MEZAN',
    subtitle: 'مشروع الميزان',
    theme: 'dark',
    morph: 'intro-cover',
    kicker: 'Al Mezan Cement · Corporate & Digital Strategy',
    summaryPoints: [
      'AL MEZAN — مشروع الميزان',
      'MORE THAN CEMENT. A SMARTER CONSTRUCTION EXPERIENCE.',
    ],
    speakerNotes:
      'الشريحة الافتتاحية لتقديم مشروع الميزان وهويته البصرية الرسمية وشعار التحول من منتج أسمنت تقليدي إلى تجربة بناء أكثر ذكاءً.',
    layoutType: 'project-name',
  },
  {
    id: 2,
    number: '02',
    chapter: 'introduction',
    chapterLabel: 'Project Members',
    title: 'Project Members',
    subtitle: 'فريق عمل مشروع الميزان',
    theme: 'light',
    morph: 'split-arc',
    kicker: '02 · Project Team',
    summaryPoints: [
      'Team Leader: Adham Hesham',
      'Team Members: Mustafa Adel · Goody Ahmed · Mahmoud Taher · Maha Abdel Nasser · Ziad Salah',
    ],
    speakerNotes:
      'تعرض قائد الفريق وأعضاء فريق إعداد وتطوير مشروع الميزان.',
    layoutType: 'project-members',
  },
  {
    id: 3,
    number: '03',
    chapter: 'introduction',
    chapterLabel: 'Business Model',
    title: 'Business Model',
    subtitle: 'نموذج العمل التجاري المتكامل لمشروع الميزان',
    theme: 'dark',
    morph: 'blueprint',
    kicker: '03 · Business Model Canvas',
    summaryPoints: [
      'Value Propositions: مساعدة العملاء على اختيار نوع الأسمنت المناسب لمشروعاتهم · تقدير كميات الأسمنت المطلوبة · توفير المعلومات الفنية والتعليمية · تنظيم احتياجات ومراحل المشروع · تقديم تجربة رقمية متكاملة تتجاوز مجرد شراء الأسمنت.',
      'Customer Segments: أصحاب المنازل · المقاولون · شركات المقاولات والإنشاءات · المهندسون والمتخصصون في مجال البناء · الموزعون والتجار.',
      'Channels: الموقع الإلكتروني والمنصة الرقمية · فيسبوك وإنستجرام · الفيديوهات والمحتوى التعليمي الرقمي · الحملات التسويقية الرقمية · الموزعون والتجار.',
      'Key Activities & Resources: إنتاج وتوفير الأسمنت، تطوير المنصة والأدوات الرقمية الذكية، العلامة التجارية للميزان، والمحتوى الفني والتسويقي.',
      'Revenue Streams: مبيعات منتجات الأسمنت · المبيعات للشركات والمشروعات · خدمات رقمية مستقبلية محتملة (غير مؤكدة حاليًا).',
    ],
    speakerNotes:
      'يستعرض نموذج العمل التجاري الكامل (Business Model Canvas) بمكوناته التسعة مع إبراز القيمة المقترحة وتوضيح أن الشراكات التكنولوجية والخدمات الرقمية المستقبلية تمثل فرصًا مقترحة.',
    layoutType: 'business-model',
  },
  {
    id: 4,
    number: '04',
    chapter: 'introduction',
    chapterLabel: 'Project Objective',
    title: 'Project Objective',
    subtitle: 'الهدف الرئيسي والأهداف الداعمة لمشروع الميزان',
    theme: 'light',
    morph: 'pillars-grid',
    kicker: '04 · Strategic Objectives',
    summaryPoints: [
      PRESENTATION_CONTENT.projectObjective.mainObjective,
      ...PRESENTATION_CONTENT.projectObjective.supportingObjectives.map(
        (obj) => `${obj.title}: ${obj.detail}`
      ),
    ],
    speakerNotes:
      'توضح الهدف الرئيسي لتحويل الميزان إلى شريك رقمي متكامل في مراحل البناء مع الأهداف الستة الداعمة.',
    layoutType: 'project-objective',
  },
  {
    id: 5,
    number: '05',
    chapter: 'introduction',
    chapterLabel: 'How We Achieve It',
    title: 'HOW WE ACHIEVE IT',
    subtitle: PRESENTATION_CONTENT.howWeAchieveIt.arabicSubtitle,
    theme: 'dark',
    morph: 'constellation',
    kicker: '05 · Implementation Pillars',
    summaryPoints: [
      ...PRESENTATION_CONTENT.howWeAchieveIt.pillars.map(
        (p) => `${p.index}. ${p.title}: ${p.description}`
      ),
      PRESENTATION_CONTENT.howWeAchieveIt.closingNote,
    ],
    speakerNotes:
      'توضح الشريحة الخامسة المحاور الستة العملية لكيفية تنفيذ مشروع AL MEZAN عبر التسويق الرقمي على Facebook وLinkedIn، والمنصة الرقمية، وجودة المنتجات، وتخصيص تجربة المستخدم، وعلاقات العملاء، والابتكار المبني على البيانات.',
    layoutType: 'how-we-achieve-it',
  },
  {
    id: 6,
    number: '06',
    chapter: 'foundation',
    chapterLabel: 'Vision & Mission',
    title: 'Vision & Mission',
    subtitle: 'الهوية التوجيهية والرسالة المؤسسية لشركة أسمنت الميزان',
    theme: 'photo-dark',
    morph: 'cover-rings',
    kicker: 'Al Mezan Cement · Brand Foundation',
    summaryPoints: [
      `Vision: ${PRESENTATION_CONTENT.vision}`,
      `Mission: ${PRESENTATION_CONTENT.mission}`,
    ],
    speakerNotes:
      'الشريحة الأولى تجمع الرؤية والرسالة الرسمية لشركة أسمنت الميزان مع إبراز الهوية البصرية والشعار الرسمي.',
    layoutType: 'vision-mission',
  },
  {
    id: 7,
    number: '07',
    chapter: 'foundation',
    chapterLabel: 'Mission Pillars',
    title: 'Mission Pillars',
    subtitle: 'المحاور الخمسة الأساسية التي تترجم رسالة أسمنت الميزان في قطاع البناء',
    theme: 'light',
    morph: 'pillars-grid',
    kicker: '02 · Core Mission Framework',
    summaryPoints: PRESENTATION_CONTENT.coreMissionPillars.map(
      (p) => `${p.title}: ${p.bullets.join(' ')}`
    ),
    speakerNotes:
      'تعرض المحاور الخمسة الأساسية للرسالة مع إبراز أهمية العلاقات طويلة الأمد والاستخدام الواعي للموارد دون فصل المسؤولية عن المبادرات الفعلية.',
    layoutType: 'mission-pillars',
  },
  {
    id: 8,
    number: '08',
    chapter: 'strategy',
    chapterLabel: 'Marketing Strategy',
    title: 'Marketing Strategy',
    subtitle: 'التوجه الاستراتيجي العام والمحاور الاستراتيجية الخمسة لأسمنت الميزان',
    theme: 'light',
    morph: 'balance-beam',
    kicker: '03 · Strategic Direction & Pillars',
    summaryPoints: [
      `Strategy: ${PRESENTATION_CONTENT.strategyMain}`,
      ...PRESENTATION_CONTENT.strategicPillars.map(
        (p) => `${p.title}: ${p.summary}`
      ),
    ],
    speakerNotes:
      'توضح التحول من مورد أسمنت إلى شريك في رحلة البناء من خلال خمسة محاور استراتيجية متكاملة.',
    layoutType: 'marketing-strategy',
  },
  {
    id: 9,
    number: '09',
    chapter: 'tactics',
    chapterLabel: 'Brand Positioning & Campaigns',
    title: 'Tactics: Brand Positioning & Creative Campaigns',
    subtitle: 'بناء مكانة وثقة العلامة التجارية وحملات SCAMPER الإبداعية',
    theme: 'split',
    morph: 'split-arc',
    kicker: '04 · Brand Positioning & Trust',
    summaryPoints: PRESENTATION_CONTENT.tactics.brandPositioning,
    speakerNotes:
      'تستعرض تكتيكات بناء المكانة والثقة وأفكار SCAMPER الثلاث (Combination وAdaptation وSubstitution) وتوحيد الهوية البصرية والمحتوى الاحترافي.',
    layoutType: 'tactics-brand',
  },
  {
    id: 10,
    number: '10',
    chapter: 'tactics',
    chapterLabel: 'Digital Transformation',
    title: 'Tactics: Digital Transformation',
    subtitle: 'تحويل الموقع الإلكتروني إلى Digital Construction Platform وأدواتها الرئيسية',
    theme: 'dark',
    morph: 'blueprint',
    kicker: '05 · Digital Construction Platform',
    summaryPoints: [
      PRESENTATION_CONTENT.tactics.digitalTransformationPlatform,
      ...PRESENTATION_CONTENT.tactics.digitalTools.map(
        (t) => `${t.title}: ${t.detail}`
      ),
    ],
    speakerNotes:
      'تعرض تحويل الموقع الإلكتروني إلى منصة بناء رقمية متكاملة مع الأدوات الأربع: Smart Cement Selector وCement Calculator وCement IQ وTechnical AI Assistant.',
    layoutType: 'tactics-digital',
  },
  {
    id: 11,
    number: '11',
    chapter: 'tactics',
    chapterLabel: 'Customer Experience',
    title: 'Tactics: Customer Experience',
    subtitle: 'التجارب الرقمية الأربع داخل المنصة ودور Workspace وProject Digital Passport',
    theme: 'light',
    morph: 'segments',
    kicker: '06 · Tailored Stakeholder Journeys',
    summaryPoints: [
      ...PRESENTATION_CONTENT.tactics.customerExperience.segments.map(
        (s) => `${s.title}: ${s.summary}`
      ),
      ...PRESENTATION_CONTENT.tactics.customerExperience.enablers.map(
        (e) => `${e.title}: ${e.detail}`
      ),
    ],
    speakerNotes:
      'تفصل التجارب الرقمية الأربع (B2C Homeowners وB2B Contractors & Companies وDistributor Experience وAl Mezan Admin) مع Workspace وProject Digital Passport.',
    layoutType: 'tactics-cx',
  },
  {
    id: 12,
    number: '12',
    chapter: 'tactics',
    chapterLabel: 'Innovation & Differentiation',
    title: 'Tactics: Innovation & Differentiation',
    subtitle: 'الخصائص الرقمية الخمس المقترحة وأمثلتها التطبيقية في قطاع البناء',
    theme: 'dark',
    morph: 'constellation',
    kicker: '07 · Proposed Advanced Digital Features',
    summaryPoints: PRESENTATION_CONTENT.tactics.proposedFeatures.map(
      (f) => `${f.title}: ${f.example}`
    ),
    speakerNotes:
      'تقدم الخصائص الرقمية الخمس المقترحة مع أمثلتها العملية المذكورة في المستند بصفتها حلولًا مقترحة للتميز عن المواقع التقليدية.',
    layoutType: 'tactics-innovation',
  },
  {
    id: 13,
    number: '13',
    chapter: 'tactics',
    chapterLabel: 'Sustainable Development',
    title: 'Tactics: Sustainable Development',
    subtitle: 'تكتيكات التطوير المستدام والاستخدام الواعي لمواد البناء والموارد',
    theme: 'photo-light',
    morph: 'sustainability',
    kicker: '08 · Responsible Construction Practices',
    summaryPoints: PRESENTATION_CONTENT.tactics.sustainableDevelopment.map(
      (s) => `${s.heading}: ${s.detail}`
    ),
    speakerNotes:
      'توضح تكتيكات الاستدامة: المحتوى التوعوي، وتوفير Sustainability & Carbon Calculator، وتقليل الهدر، ودمج الاستدامة في التجربة الرقمية.',
    layoutType: 'tactics-sustainability',
  },
  {
    id: 14,
    number: '14',
    chapter: 'tactics',
    chapterLabel: 'Marketing Channels',
    title: 'Marketing Channels',
    subtitle: 'القنوات التسويقية الخمس الداعمة لتنفيذ التكتيكات والتفاعل مع الجمهور',
    theme: 'dark',
    morph: 'channels',
    kicker: '09 · Integrated Channel Ecosystem',
    summaryPoints: PRESENTATION_CONTENT.marketingChannels.map(
      (c) => `${c.channel}: ${c.role}`
    ),
    speakerNotes:
      'تستعرض دور القنوات التسويقية الخمس: Website وFacebook وInstagram وVideo Content وDigital Campaigns.',
    layoutType: 'marketing-channels',
  },
  {
    id: 15,
    number: '15',
    chapter: 'measurement',
    chapterLabel: 'Performance Measurement',
    title: 'Performance Measurement',
    subtitle: 'مؤشرات الأداء الستة لقياس الوصول والتفاعل واستخدام المنصة ورضا العملاء',
    theme: 'light',
    morph: 'pillars-grid',
    kicker: '10 · Key Performance Indicators',
    summaryPoints: PRESENTATION_CONTENT.performanceIndicators.map(
      (kpi) => `${kpi.title}: ${kpi.description}`
    ),
    speakerNotes:
      'توضح المؤشرات الستة لقياس الأداء بدون افتراض أرقام أو نتائج غير موجودة في المستند.',
    layoutType: 'performance-measurement',
  },
  {
    id: 16,
    number: '16',
    chapter: 'measurement',
    chapterLabel: 'Competitive Advantage',
    title: 'Competitive Advantage',
    subtitle: 'المزايا التنافسية الخمس التي تميز منصة وتجربة أسمنت الميزان في السوق',
    theme: 'dark',
    morph: 'left-index',
    kicker: '11 · Differentiation Value',
    summaryPoints: PRESENTATION_CONTENT.competitiveAdvantages.map(
      (adv) => `${adv.title}: ${adv.description}`
    ),
    speakerNotes:
      'تلخص المزايا التنافسية الخمس المدعومة بالأدوات والخدمات المقترحة في المنصة.',
    layoutType: 'competitive-advantage',
  },
  {
    id: 17,
    number: '17',
    chapter: 'execution',
    chapterLabel: 'Implementation Timeline & Budget',
    title: 'Implementation Timeline & Budget',
    subtitle: 'الخطة التنفيذية التقديرية لستة أشهر وتوزيع الميزانية وأولويات التنفيذ',
    theme: 'dark',
    morph: 'closing',
    kicker: '12 · Planning Estimates & Execution Roadmap',
    summaryPoints: [
      ...PRESENTATION_CONTENT.implementation.timeline.map(
        (m) => `${m.month} — ${m.title}: ${m.detail}`
      ),
      `Budget Allocation (100%): ${PRESENTATION_CONTENT.implementation.budgetAllocation
        .map((b) => `${b.category} (${b.percent}%)`)
        .join(' · ')}`,
      PRESENTATION_CONTENT.implementation.planningDisclaimer,
    ],
    speakerNotes:
      'تقدم الجدول الزمني التقديري لستة أشهر، وتوزيع الميزانية بنسبة 100%، وأولويات الميزانية والتنفيذ الثلاث مع التأكيد على كونها تقديرات تخطيطية.',
    layoutType: 'timeline-budget',
  },
];

// Dynamically determine the last original slide before appending new Social Media slides
const LAST_ORIGINAL_SLIDE = ORIGINAL_SLIDES[ORIGINAL_SLIDES.length - 1];
const NEXT_SLIDE_START_ID = LAST_ORIGINAL_SLIDE.id + 1;

const APPENDED_SOCIAL_SLIDES: SlideDefinition[] = [
  {
    id: NEXT_SLIDE_START_ID,
    number: String(NEXT_SLIDE_START_ID).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Social Media Overview',
    title: 'Social Media Overview',
    subtitle: 'الحضور الرقمي لأسمنت الميزان عبر منصات التواصل الاجتماعي الأربع',
    theme: 'dark',
    morph: 'channels',
    kicker: '13 · Social Media Presence',
    summaryPoints: PRESENTATION_CONTENT.socialMediaShowcase.platforms.map(
      (p) => `${p.name}: ${p.purposeEn} — ${p.purposeAr}`
    ),
    speakerNotes:
      'نظرة عامة على منصات التواصل الاجتماعي الأربع لمشروع أسمنت الميزان: Facebook وLinkedIn وYouTube وTikTok، مع توضيح الدور التسويقي لكل منصة.',
    layoutType: 'social-media-overview',
  },
  {
    id: NEXT_SLIDE_START_ID + 1,
    number: String(NEXT_SLIDE_START_ID + 1).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Facebook Showcase — Part 1',
    title: 'Facebook Showcase — Part 1',
    subtitle: 'الحضور الرسمي على Facebook ونماذج المحتوى المنشور (الجزء الأول)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '14 · Social Media — Facebook (01 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.facebook.screenshots
        .slice(0, 3)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الأول من عرض صفحة أسمنت الميزان الرسمية على Facebook ويستعرض المنشورات 1 إلى 3 بحجم أكبر لسهولة القراءة.',
    layoutType: 'social-facebook-1',
  },
  {
    id: NEXT_SLIDE_START_ID + 2,
    number: String(NEXT_SLIDE_START_ID + 2).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Facebook Showcase — Part 2',
    title: 'Facebook Showcase — Part 2',
    subtitle: 'الحضور الرسمي على Facebook ونماذج المحتوى المنشور (الجزء الثاني)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '14 · Social Media — Facebook (02 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.facebook.screenshots
        .slice(3, 6)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الثاني من عرض صفحة أسمنت الميزان الرسمية على Facebook ويستعرض المنشورات 4 إلى 6 بحجم أكبر لسهولة القراءة.',
    layoutType: 'social-facebook-2',
  },
  {
    id: NEXT_SLIDE_START_ID + 3,
    number: String(NEXT_SLIDE_START_ID + 3).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Facebook Showcase — Part 3',
    title: 'Facebook Showcase — Part 3',
    subtitle: 'الحضور الرسمي على Facebook ونماذج المحتوى المنشور (الجزء الثالث)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '14 · Social Media — Facebook (03 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.facebook.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.facebook.screenshots
        .slice(6, 10)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الثالث من عرض صفحة أسمنت الميزان الرسمية على Facebook ويستعرض المنشورات 7 إلى 10 في شبكة 2×2 متوازنة.',
    layoutType: 'social-facebook-3',
  },
];

// Dynamically determine the last existing slide before appending LinkedIn Showcase slides
const PRE_LINKEDIN_SLIDES: SlideDefinition[] = [
  ...ORIGINAL_SLIDES,
  ...APPENDED_SOCIAL_SLIDES,
];
const LAST_EXISTING_SLIDE = PRE_LINKEDIN_SLIDES[PRE_LINKEDIN_SLIDES.length - 1];
const LINKEDIN_START_ID = LAST_EXISTING_SLIDE.id + 1;

const APPENDED_LINKEDIN_SLIDES: SlideDefinition[] = [
  {
    id: LINKEDIN_START_ID,
    number: String(LINKEDIN_START_ID).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'LinkedIn Showcase — Part 1',
    title: 'LinkedIn Showcase — Part 1',
    subtitle: 'الحضور المهني على LinkedIn ونماذج المحتوى المنشور (الجزء الأول)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '15 · Social Media — LinkedIn (01 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.linkedin.screenshots
        .slice(0, 3)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الأول من عرض صفحة أسمنت الميزان الرسمية على LinkedIn ويستعرض المنشورات 1 إلى 3 الخاصة بالاختبارات الفنية ومشروعات البنية التحتية والتخطيط الاستراتيجي.',
    layoutType: 'social-linkedin-1',
  },
  {
    id: LINKEDIN_START_ID + 1,
    number: String(LINKEDIN_START_ID + 1).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'LinkedIn Showcase — Part 2',
    title: 'LinkedIn Showcase — Part 2',
    subtitle: 'الحضور المهني على LinkedIn ونماذج المحتوى المنشور (الجزء الثاني)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '15 · Social Media — LinkedIn (02 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.linkedin.screenshots
        .slice(3, 6)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الثاني من عرض صفحة أسمنت الميزان الرسمية على LinkedIn ويستعرض المنشورات 4 إلى 6 الخاصة بالثبات والتوازن وجودة الأساس.',
    layoutType: 'social-linkedin-2',
  },
  {
    id: LINKEDIN_START_ID + 2,
    number: String(LINKEDIN_START_ID + 2).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'LinkedIn Showcase — Part 3',
    title: 'LinkedIn Showcase — Part 3',
    subtitle: 'الحضور المهني على LinkedIn ونماذج المحتوى المنشور (الجزء الثالث)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '15 · Social Media — LinkedIn (03 / 03)',
    summaryPoints: [
      `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageName})`,
      `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.purposeEn}`,
      `Official Page: ${PRESENTATION_CONTENT.socialMediaShowcase.linkedin.pageUrl}`,
      ...PRESENTATION_CONTENT.socialMediaShowcase.linkedin.screenshots
        .slice(6, 9)
        .map((s) => `${s.date}: ${s.title}`),
    ],
    speakerNotes:
      'الجزء الثالث من عرض صفحة أسمنت الميزان الرسمية على LinkedIn ويستعرض المنشورات 7 إلى 9 الخاصة بكفاءة التنفيذ واختيار المنتج المناسب والاستدامة.',
    layoutType: 'social-linkedin-3',
  },
];

// Insert YouTube Showcase slides in the exact social media sequence position (right after LinkedIn Showcase, keeping TikTok after YouTube)
const PRE_YOUTUBE_SLIDES: SlideDefinition[] = [
  ...PRE_LINKEDIN_SLIDES,
  ...APPENDED_LINKEDIN_SLIDES,
];
const LAST_PRE_YOUTUBE_SLIDE =
  PRE_YOUTUBE_SLIDES[PRE_YOUTUBE_SLIDES.length - 1];
const YOUTUBE_START_ID = LAST_PRE_YOUTUBE_SLIDE.id + 1;

const APPENDED_YOUTUBE_SLIDES: SlideDefinition[] =
  PRESENTATION_CONTENT.socialMediaShowcase.youtube.videos.map((video, idx) => {
    const slideId = YOUTUBE_START_ID + idx;
    const totalVideos =
      PRESENTATION_CONTENT.socialMediaShowcase.youtube.videos.length;
    const partLabel = `${String(idx + 1).padStart(2, '0')} / ${String(
      totalVideos
    ).padStart(2, '0')}`;

    return {
      id: slideId,
      number: String(slideId).padStart(2, '0'),
      chapter: 'social-media' as const,
      chapterLabel: `YouTube Showcase — ${video.label}`,
      title: `YouTube Showcase — ${video.label}`,
      subtitle: `الحضور المرئي على YouTube — عرض ${video.label} لقناة ${PRESENTATION_CONTENT.socialMediaShowcase.youtube.pageName}`,
      theme: 'dark' as const,
      morph: 'constellation' as const,
      kicker: `16 · Social Media — YouTube (${partLabel})`,
      summaryPoints: [
        `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.youtube.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.youtube.pageName})`,
        `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.youtube.purposeEn}`,
        `Official Channel: ${PRESENTATION_CONTENT.socialMediaShowcase.youtube.pageUrl}`,
        `${video.label}: ${video.format} (${video.duration})`,
      ],
      speakerNotes: `عرض ${video.label} الرسمي من قناة أسمنت الميزان على يوتيوب (${PRESENTATION_CONTENT.socialMediaShowcase.youtube.pageUrl}) ضمن محور التسويق المرئي والتعريف بالمنتجات.`,
      layoutType: idx === 0 ? 'social-youtube-1' : 'social-youtube-2',
    };
  });

// Insert TikTok Showcase slides immediately after YouTube Showcase in the exact social media sequence
const PRE_TIKTOK_SLIDES: SlideDefinition[] = [
  ...PRE_YOUTUBE_SLIDES,
  ...APPENDED_YOUTUBE_SLIDES,
];
const LAST_PRE_TIKTOK_SLIDE =
  PRE_TIKTOK_SLIDES[PRE_TIKTOK_SLIDES.length - 1];
const TIKTOK_START_ID = LAST_PRE_TIKTOK_SLIDE.id + 1;

const APPENDED_TIKTOK_SLIDES: SlideDefinition[] =
  PRESENTATION_CONTENT.socialMediaShowcase.tiktok.videos.map((video, idx) => {
    const slideId = TIKTOK_START_ID + idx;
    const totalVideos =
      PRESENTATION_CONTENT.socialMediaShowcase.tiktok.videos.length;
    const partLabel = `${String(idx + 1).padStart(2, '0')} / ${String(
      totalVideos
    ).padStart(2, '0')}`;

    return {
      id: slideId,
      number: String(slideId).padStart(2, '0'),
      chapter: 'social-media' as const,
      chapterLabel: `TikTok Showcase — ${video.label}`,
      title: `TikTok Showcase — ${video.label}`,
      subtitle: `الحضور المرئي على TikTok — عرض ${video.label} لحساب ${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.pageName}`,
      theme: 'dark' as const,
      morph: 'constellation' as const,
      kicker: `17 · Social Media — TikTok (${partLabel})`,
      summaryPoints: [
        `Platform: ${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.platform} (${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.pageName})`,
        `Purpose: ${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.purposeEn}`,
        `Official TikTok: ${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.pageUrl}`,
        `${video.label}: ${video.format} (${video.duration})`,
      ],
      speakerNotes: `عرض ${video.label} الرسمي من حساب أسمنت الميزان على تيك توك (${PRESENTATION_CONTENT.socialMediaShowcase.tiktok.pageUrl}) ضمن محور الفيديوهات القصيرة والتفاعل مع الجمهور.`,
      layoutType: idx === 0 ? 'social-tiktok-1' : 'social-tiktok-2',
    };
  });

// Preserve existing Facebook Campaign Results section immediately after the Social Media platform showcases
const PRE_CAMPAIGN_RESULTS_SLIDES: SlideDefinition[] = [
  ...PRE_TIKTOK_SLIDES,
  ...APPENDED_TIKTOK_SLIDES,
];
const LAST_PRE_RESULTS_SLIDE =
  PRE_CAMPAIGN_RESULTS_SLIDES[PRE_CAMPAIGN_RESULTS_SLIDES.length - 1];
const CAMPAIGN_RESULTS_START_ID = LAST_PRE_RESULTS_SLIDE.id + 1;

const APPENDED_CAMPAIGN_RESULTS_SLIDES: SlideDefinition[] = [
  {
    id: CAMPAIGN_RESULTS_START_ID,
    number: String(CAMPAIGN_RESULTS_START_ID).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Paid Campaign Performance',
    title: 'Paid Campaign Performance',
    subtitle:
      'نتائج الحملة الإعلانية الممولة الأولى لأسمنت الميزان عبر Meta Ads Manager للفترة 23–27 نوفمبر 2026',
    theme: 'dark',
    morph: 'constellation',
    kicker: '17 · Campaign Results — Facebook Ads Manager',
    summaryPoints: [
      `Campaign Name: ${PRESENTATION_CONTENT.facebookCampaignResults.paidCampaign.campaignName}`,
      `Reporting Period: ${PRESENTATION_CONTENT.facebookCampaignResults.paidCampaign.reportingPeriod}`,
      `Messaging Conversations: ${PRESENTATION_CONTENT.facebookCampaignResults.paidCampaign.primaryResult.value}`,
      ...PRESENTATION_CONTENT.facebookCampaignResults.paidCampaign.kpis.map(
        (k) => `${k.label}: ${k.value}`
      ),
    ],
    speakerNotes:
      'تستعرض النتائج الفعلية للحملة الإعلانية الممولة الأولى (First campaign AI Meezan) خلال الفترة من 23 إلى 27 نوفمبر 2026: 31 محادثة رسائل، وصول 2,442، ظهور 3,485، إنفاق EGP 392.65، وتكلفة نتيجة EGP 12.67.',
    layoutType: 'facebook-paid-campaign',
  },
  {
    id: CAMPAIGN_RESULTS_START_ID + 1,
    number: String(CAMPAIGN_RESULTS_START_ID + 1).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Facebook Page Performance',
    title: 'Facebook Page Performance',
    subtitle:
      'مؤشرات أداء صفحة أسمنت الميزان الرسمية على فيسبوك عبر Meta Business Suite للفترة 23–27 نوفمبر 2026',
    theme: 'dark',
    morph: 'channels',
    kicker: '18 · Campaign Results — Meta Business Suite Insights',
    summaryPoints: [
      `Reporting Period: ${PRESENTATION_CONTENT.facebookCampaignResults.pagePerformance.reportingPeriod}`,
      ...PRESENTATION_CONTENT.facebookCampaignResults.pagePerformance.heroMetrics.map(
        (m) => `${m.label}: ${m.value} (${m.growth})`
      ),
      ...PRESENTATION_CONTENT.facebookCampaignResults.pagePerformance.secondaryMetrics.map(
        (m) => `${m.label}: ${m.value} (${m.growth})`
      ),
    ],
    speakerNotes:
      'تعرض مؤشرات أداء صفحة أسمنت الميزان من Meta Business Suite للفترة من 23 إلى 27 نوفمبر 2026 بشكل مستقل عن الحملة الممولة: 2.7K مشاهدة (+55.4%)، 156 نقرة رابط (+875%)، 1.3K مشاهد (+58.3%)، 138 زيارة (+200%)، 40 تفاعل (+60%)، و11 متابعًا جديدًا (+266.7%).',
    layoutType: 'facebook-page-performance',
  },
];

// Preserve existing Facebook Messages & Customer Inquiries slides immediately after Facebook Campaign Results
const PRE_MESSAGES_SLIDES: SlideDefinition[] = [
  ...PRE_CAMPAIGN_RESULTS_SLIDES,
  ...APPENDED_CAMPAIGN_RESULTS_SLIDES,
];
const LAST_PRE_MESSAGES_SLIDE =
  PRE_MESSAGES_SLIDES[PRE_MESSAGES_SLIDES.length - 1];
const MESSAGES_START_ID = LAST_PRE_MESSAGES_SLIDE.id + 1;

const APPENDED_MESSAGES_SLIDES: SlideDefinition[] = [
  {
    id: MESSAGES_START_ID,
    number: String(MESSAGES_START_ID).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Messages & Customer Inquiries — Part 1',
    title: 'Messages & Customer Inquiries — Part 1',
    subtitle:
      'نماذج حقيقية من رسائل واستفسارات العملاء عبر صفحة فيسبوك مع حماية الهوية (الجزء الأول)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '19 · Facebook Showcase — Customer Inquiries (01 / 03)',
    summaryPoints:
      PRESENTATION_CONTENT.facebookMessagesShowcase.conversations
        .slice(0, 3)
        .map((c) => `${c.category}: ${c.summaryAr} (${c.timestamp})`),
    speakerNotes:
      'الجزء الأول من عرض رسائل واستفسارات العملاء عبر صفحة فيسبوك الرسمية (المحادثات 1 إلى 3) مع طمس الأسماء والصور الشخصية حفاظاً على الخصوصية.',
    layoutType: 'facebook-messages-1',
  },
  {
    id: MESSAGES_START_ID + 1,
    number: String(MESSAGES_START_ID + 1).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Messages & Customer Inquiries — Part 2',
    title: 'Messages & Customer Inquiries — Part 2',
    subtitle:
      'نماذج حقيقية من رسائل واستفسارات العملاء عبر صفحة فيسبوك مع حماية الهوية (الجزء الثاني)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '19 · Facebook Showcase — Customer Inquiries (02 / 03)',
    summaryPoints:
      PRESENTATION_CONTENT.facebookMessagesShowcase.conversations
        .slice(3, 6)
        .map((c) => `${c.category}: ${c.summaryAr} (${c.timestamp})`),
    speakerNotes:
      'الجزء الثاني من عرض رسائل واستفسارات العملاء عبر صفحة فيسبوك الرسمية (المحادثات 4 إلى 6) حول أسعار الطن والاستفسارات الأولية.',
    layoutType: 'facebook-messages-2',
  },
  {
    id: MESSAGES_START_ID + 2,
    number: String(MESSAGES_START_ID + 2).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'Messages & Customer Inquiries — Part 3',
    title: 'Messages & Customer Inquiries — Part 3',
    subtitle:
      'نماذج حقيقية من رسائل واستفسارات العملاء عبر صفحة فيسبوك مع حماية الهوية (الجزء الثالث)',
    theme: 'dark',
    morph: 'constellation',
    kicker: '19 · Facebook Showcase — Customer Inquiries (03 / 03)',
    summaryPoints:
      PRESENTATION_CONTENT.facebookMessagesShowcase.conversations
        .slice(6, 9)
        .map((c) => `${c.category}: ${c.summaryAr} (${c.timestamp})`),
    speakerNotes:
      'الجزء الثالث من عرض رسائل واستفسارات العملاء عبر صفحة فيسبوك الرسمية (المحادثات 7 إلى 9) بما فيها صندوق الوارد واستفسارات التفاصيل والأسعار والموقع.',
    layoutType: 'facebook-messages-3',
  },
];

// Place LinkedIn Organic Performance at the VERY END of the entire presentation (after all existing slides)
const PRE_LINKEDIN_RESULTS_SLIDES: SlideDefinition[] = [
  ...PRE_MESSAGES_SLIDES,
  ...APPENDED_MESSAGES_SLIDES,
];
const LAST_PRE_LINKEDIN_RESULTS_SLIDE =
  PRE_LINKEDIN_RESULTS_SLIDES[PRE_LINKEDIN_RESULTS_SLIDES.length - 1];
const LINKEDIN_RESULTS_START_ID = LAST_PRE_LINKEDIN_RESULTS_SLIDE.id + 1;

const APPENDED_LINKEDIN_RESULTS_SLIDES: SlideDefinition[] = [
  {
    id: LINKEDIN_RESULTS_START_ID,
    number: String(LINKEDIN_RESULTS_START_ID).padStart(2, '0'),
    chapter: 'social-media',
    chapterLabel: 'LinkedIn Organic Performance',
    title: 'LinkedIn Organic Performance',
    subtitle:
      'النتائج العضوية لصفحة أسمنت الميزان الرسمية على لينكدإن للفترة 27 أكتوبر – 25 نوفمبر 2026',
    theme: 'dark',
    morph: 'constellation',
    kicker: '20 · Campaign Results — LinkedIn Page Analytics',
    summaryPoints: [
      `Reporting Period: ${PRESENTATION_CONTENT.linkedinCampaignResults.reportingPeriod}`,
      `Organic Impressions: ${PRESENTATION_CONTENT.linkedinCampaignResults.verifiedMetrics.impressions.value}`,
      `Impressions Growth: ${PRESENTATION_CONTENT.linkedinCampaignResults.verifiedMetrics.growth.value}`,
      ...PRESENTATION_CONTENT.linkedinCampaignResults.strategicHighlights.map(
        (h) => `${h.title} (Strategic Highlight): ${h.description}`
      ),
    ],
    speakerNotes:
      'تعرض النتائج العضوية الفعلية لصفحة أسمنت الميزان على لينكدإن للفترة من 27 أكتوبر إلى 25 نوفمبر 2026: 1,139 ظهور عضوي بنمو +14,137.5%، مع عرض المحاور الاستراتيجية النوعية الثلاثة دون دمجها كأرقام قياس.',
    layoutType: 'linkedin-organic-performance',
  },
];

// Reserved position for future Customer Requests section
export const RESERVED_SOCIAL_MEDIA_SLIDES = [
  {
    id: LINKEDIN_RESULTS_START_ID + 1,
    number: String(LINKEDIN_RESULTS_START_ID + 1).padStart(2, '0'),
    title: 'Customer Requests (Future Section)',
    status: 'reserved' as const,
  },
];

// Append HOW WE CAN IMPROVE – RECOMMENDATIONS at the VERY END of the entire presentation (Slides 35–39)
const PRE_RECOMMENDATIONS_SLIDES: SlideDefinition[] = [
  ...PRE_LINKEDIN_RESULTS_SLIDES,
  ...APPENDED_LINKEDIN_RESULTS_SLIDES,
];
export const RECOMMENDATIONS_START_INDEX = PRE_RECOMMENDATIONS_SLIDES.length;
const RECOMMENDATIONS_START_ID =
  PRE_RECOMMENDATIONS_SLIDES[PRE_RECOMMENDATIONS_SLIDES.length - 1].id + 1;

const APPENDED_RECOMMENDATIONS_SLIDES: SlideDefinition[] = [
  {
    id: RECOMMENDATIONS_START_ID,
    number: String(RECOMMENDATIONS_START_ID).padStart(2, '0'),
    chapter: 'recommendations',
    chapterLabel: 'Recommendations — Content Strategy',
    title: PRESENTATION_CONTENT.recommendations.slides.contentStrategy.title,
    subtitle:
      PRESENTATION_CONTENT.recommendations.slides.contentStrategy.subtitle,
    theme: 'dark',
    morph: 'pillars-grid',
    kicker: `${PRESENTATION_CONTENT.recommendations.sectionTitle} · 01 / 05`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.recommendations.slides.contentStrategy.items.map(
        (item) => `${item.heading}: ${item.description}`
      ),
      `Expected Impact: ${PRESENTATION_CONTENT.recommendations.slides.contentStrategy.expectedImpact}`,
    ],
    speakerNotes:
      'توصيات استراتيجية المحتوى لتحويل منشورات أسمنت الميزان إلى محتوى تعليمي مبني على أسئلة العملاء الحقيقية وتجارب مواقع البناء لزيادة الوعي وبناء الثقة.',
    layoutType: 'rec-content-strategy',
  },
  {
    id: RECOMMENDATIONS_START_ID + 1,
    number: String(RECOMMENDATIONS_START_ID + 1).padStart(2, '0'),
    chapter: 'recommendations',
    chapterLabel: 'Recommendations — Product Improvement',
    title: PRESENTATION_CONTENT.recommendations.slides.productImprovement.title,
    subtitle:
      PRESENTATION_CONTENT.recommendations.slides.productImprovement.subtitle,
    theme: 'dark',
    morph: 'blueprint',
    kicker: `${PRESENTATION_CONTENT.recommendations.sectionTitle} · 02 / 05`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.recommendations.slides.productImprovement.items.map(
        (item) => `${item.heading}: ${item.description}`
      ),
      `Expected Impact: ${PRESENTATION_CONTENT.recommendations.slides.productImprovement.expectedImpact}`,
    ],
    speakerNotes:
      'توصيات تطوير المنتج الرقمي عبر إبراز Smart Selector وBuild Calculator وTechnical Hub وDigital Product Passport لتحويل الميزان من مورد تقليدي إلى منصة حلول رقمية.',
    layoutType: 'rec-product-improvement',
  },
  {
    id: RECOMMENDATIONS_START_ID + 2,
    number: String(RECOMMENDATIONS_START_ID + 2).padStart(2, '0'),
    chapter: 'recommendations',
    chapterLabel: 'Recommendations — Marketing Budget',
    title: PRESENTATION_CONTENT.recommendations.slides.marketingBudget.title,
    subtitle:
      PRESENTATION_CONTENT.recommendations.slides.marketingBudget.subtitle,
    theme: 'dark',
    morph: 'balance-beam',
    kicker: `${PRESENTATION_CONTENT.recommendations.sectionTitle} · 03 / 05`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.recommendations.slides.marketingBudget.items.map(
        (item) => `${item.heading}: ${item.description}`
      ),
      'Current Campaign Benchmark (Historical Facebook Results): 31 محادثة على Facebook · متوسط تكلفة المحادثة: 12.67 جنيه مصري.',
      `Expected Impact: ${PRESENTATION_CONTENT.recommendations.slides.marketingBudget.expectedImpact}`,
    ],
    speakerNotes:
      'توصيات تحسين كفاءة الميزانية التسويقية بالاختبار قبل التوسع والتركيز على النتائج ذات القيمة، مع عرض نتائج حملة فيسبوك السابقة (31 محادثة بمتوسط 12.67 جنيه مصري) كمرجع تاريخي فعلي وليست أهدافًا مستقبلية.',
    layoutType: 'rec-marketing-budget',
  },
  {
    id: RECOMMENDATIONS_START_ID + 3,
    number: String(RECOMMENDATIONS_START_ID + 3).padStart(2, '0'),
    chapter: 'recommendations',
    chapterLabel: 'Recommendations — Customer Engagement',
    title: PRESENTATION_CONTENT.recommendations.slides.customerEngagement.title,
    subtitle:
      PRESENTATION_CONTENT.recommendations.slides.customerEngagement.subtitle,
    theme: 'dark',
    morph: 'channels',
    kicker: `${PRESENTATION_CONTENT.recommendations.sectionTitle} · 04 / 05`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.recommendations.slides.customerEngagement.items.map(
        (item) => `${item.heading}: ${item.description}`
      ),
      `Expected Impact: ${PRESENTATION_CONTENT.recommendations.slides.customerEngagement.expectedImpact}`,
    ],
    speakerNotes:
      'توصيات تعزيز التفاعل مع العملاء عبر الردود السريعة والواضحة وتوجيههم إلى أدوات الموقع الرقمية وبناء علاقة طويلة الأمد دون افتراض أن كل استفسار يمثل عملية شراء.',
    layoutType: 'rec-customer-engagement',
  },
  {
    id: RECOMMENDATIONS_START_ID + 4,
    number: String(RECOMMENDATIONS_START_ID + 4).padStart(2, '0'),
    chapter: 'recommendations',
    chapterLabel: 'Recommendations — Performance Tracking',
    title:
      PRESENTATION_CONTENT.recommendations.slides.performanceTracking.title,
    subtitle:
      PRESENTATION_CONTENT.recommendations.slides.performanceTracking.subtitle,
    theme: 'dark',
    morph: 'closing',
    kicker: `${PRESENTATION_CONTENT.recommendations.sectionTitle} · 05 / 05`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.recommendations.slides.performanceTracking.items.map(
        (item) => `${item.heading}: ${item.description}`
      ),
      `Expected Impact: ${PRESENTATION_CONTENT.recommendations.slides.performanceTracking.expectedImpact}`,
    ],
    speakerNotes:
      'توصيات متابعة وتحسين الأداء بشكل دوري عبر Facebook وLinkedIn وYouTube وTikTok وربط نتائج التسويق بزيارات الموقع واستخدام الخدمات الرقمية لاتخاذ قرارات مبنية على البيانات.',
    layoutType: 'rec-performance-tracking',
  },
];

// Append CAMPAIGN PLANNING at the VERY END of the entire presentation, immediately after Recommendations (Slides 40–44)
const PRE_CAMPAIGN_PLANNING_SLIDES: SlideDefinition[] = [
  ...PRE_RECOMMENDATIONS_SLIDES,
  ...APPENDED_RECOMMENDATIONS_SLIDES,
];
export const CAMPAIGN_PLANNING_START_INDEX = PRE_CAMPAIGN_PLANNING_SLIDES.length;
const CAMPAIGN_PLANNING_START_ID =
  PRE_CAMPAIGN_PLANNING_SLIDES[PRE_CAMPAIGN_PLANNING_SLIDES.length - 1].id + 1;

const APPENDED_CAMPAIGN_PLANNING_SLIDES: SlideDefinition[] = [
  {
    id: CAMPAIGN_PLANNING_START_ID,
    number: String(CAMPAIGN_PLANNING_START_ID).padStart(2, '0'),
    chapter: 'campaign-planning',
    chapterLabel: 'Campaign Planning — Objectives',
    title: PRESENTATION_CONTENT.campaignPlanning.objectives.title,
    subtitle: PRESENTATION_CONTENT.campaignPlanning.objectives.subtitle,
    theme: 'dark',
    morph: 'balance-beam',
    kicker: `${PRESENTATION_CONTENT.campaignPlanning.sectionTitle} · 01 / 05`,
    summaryPoints: [
      `Engagement Campaign: ${PRESENTATION_CONTENT.campaignPlanning.objectives.engagement.points.join(' ')}`,
      `Views Campaign: ${PRESENTATION_CONTENT.campaignPlanning.objectives.views.points.join(' ')}`,
      `Our Strategy: ${PRESENTATION_CONTENT.campaignPlanning.objectives.strategy.points.join(' ')}`,
    ],
    speakerNotes:
      'توضح الفرق بين حملات Engagement وحملات Views وكيفية الجمع بينهما لتحقيق توازن بين الانتشار والوعي وبناء التفاعل مع الجمهور.',
    layoutType: 'campaign-objectives',
  },
  {
    id: CAMPAIGN_PLANNING_START_ID + 1,
    number: String(CAMPAIGN_PLANNING_START_ID + 1).padStart(2, '0'),
    chapter: 'campaign-planning',
    chapterLabel: 'Campaign Planning — Actual Campaign',
    title: PRESENTATION_CONTENT.campaignPlanning.actualCampaign.title,
    subtitle: PRESENTATION_CONTENT.campaignPlanning.actualCampaign.subtitle,
    theme: 'dark',
    morph: 'pillars-grid',
    kicker: `${PRESENTATION_CONTENT.campaignPlanning.sectionTitle} · 02 / 05`,
    summaryPoints: [
      'Actual Campaign Setup: Engagement · 7 Days · Lifetime Budget EGP 700 · Average Daily Budget EGP 100.',
      `Campaign Approach: ${PRESENTATION_CONTENT.campaignPlanning.actualCampaign.approach}`,
      ...PRESENTATION_CONTENT.campaignPlanning.actualCampaign.learnings.map(
        (l) => `What We Learned: ${l}`
      ),
    ],
    speakerNotes:
      'تعرض تفاصيل التجربة الإعلانية الفعلية الأولى (Engagement لمدة 7 أيام بميزانية إجمالية 700 جنيه بمتوسط 100 جنيه يوميًا) والدروس المستفادة دون إضافة أرقام غير موثقة.',
    layoutType: 'campaign-actual',
  },
  {
    id: CAMPAIGN_PLANNING_START_ID + 2,
    number: String(CAMPAIGN_PLANNING_START_ID + 2).padStart(2, '0'),
    chapter: 'campaign-planning',
    chapterLabel: 'Campaign Planning — Proposed Plan',
    title: PRESENTATION_CONTENT.campaignPlanning.proposedCampaign.title,
    subtitle: PRESENTATION_CONTENT.campaignPlanning.proposedCampaign.subtitle,
    theme: 'dark',
    morph: 'blueprint',
    kicker: `${PRESENTATION_CONTENT.campaignPlanning.sectionTitle} · 03 / 05`,
    summaryPoints: [
      'PROPOSED Campaign (Not Yet Executed): Engagement & Views · 30 Days · Lifetime Budget EGP 3,000 · Average Daily Budget EGP 100.',
      'Proposed Budget Allocation: Engagement 60% (EGP 1,800) · Views 40% (EGP 1,200).',
      ...PRESENTATION_CONTENT.campaignPlanning.proposedCampaign.whyAllocation,
      `Optimization Strategy: ${PRESENTATION_CONTENT.campaignPlanning.proposedCampaign.optimizationStrategy.join(' ')}`,
    ],
    speakerNotes:
      'تعرض خطة الحملة المقترحة لمدة 30 يومًا بميزانية 3,000 جنيه (60% للتفاعل بقيمة 1,800 جنيه و40% للمشاهدات بقيمة 1,200 جنيه) مع التأكيد الواضح على أنها خطة مقترحة وليست منفذة.',
    layoutType: 'campaign-proposed',
  },
  {
    id: CAMPAIGN_PLANNING_START_ID + 3,
    number: String(CAMPAIGN_PLANNING_START_ID + 3).padStart(2, '0'),
    chapter: 'campaign-planning',
    chapterLabel: 'Campaign Planning — Targeting',
    title: PRESENTATION_CONTENT.campaignPlanning.targeting.title,
    subtitle: PRESENTATION_CONTENT.campaignPlanning.targeting.subtitle,
    theme: 'dark',
    morph: 'channels',
    kicker: `${PRESENTATION_CONTENT.campaignPlanning.sectionTitle} · 04 / 05`,
    summaryPoints: PRESENTATION_CONTENT.campaignPlanning.targeting.pillars.map(
      (p) => `${p.heading}: ${p.description}`
    ),
    speakerNotes:
      'توضح استراتيجية الاستهداف للجمهور المهتم بالبناء والتشييد والأسمنت، مع التركيز على مناطق جغرافية محددة وفق نطاق التوزيع والتغطية الفعلية لأسمنت الميزان دون افتراض أسماء مدن غير مزودة.',
    layoutType: 'campaign-targeting',
  },
  {
    id: CAMPAIGN_PLANNING_START_ID + 4,
    number: String(CAMPAIGN_PLANNING_START_ID + 4).padStart(2, '0'),
    chapter: 'campaign-planning',
    chapterLabel: 'Campaign Planning — Optimization',
    title: PRESENTATION_CONTENT.campaignPlanning.optimization.title,
    subtitle: PRESENTATION_CONTENT.campaignPlanning.optimization.subtitle,
    theme: 'dark',
    morph: 'closing',
    kicker: `${PRESENTATION_CONTENT.campaignPlanning.sectionTitle} · 05 / 05`,
    summaryPoints: PRESENTATION_CONTENT.campaignPlanning.optimization.steps.map(
      (s) => `${s.heading}: ${s.description}`
    ),
    speakerNotes:
      'تعرض منهجية متابعة وتحسين الحملة عبر 5 محاور: متابعة الأداء، اختبار المحتوى، مقارنة استجابة الجمهور في المناطق المستهدفة، تحسين توزيع الميزانية، والتحسين المستمر بالبيانات الفعلية.',
    layoutType: 'campaign-optimization',
  },
];

// Append AL MEZAN DIGITAL PLATFORM at the VERY END of the entire presentation, immediately after Campaign Planning (Slides 45–50)
const PRE_DIGITAL_PLATFORM_SLIDES: SlideDefinition[] = [
  ...PRE_CAMPAIGN_PLANNING_SLIDES,
  ...APPENDED_CAMPAIGN_PLANNING_SLIDES,
];
export const DIGITAL_PLATFORM_START_INDEX = PRE_DIGITAL_PLATFORM_SLIDES.length;
const DIGITAL_PLATFORM_START_ID =
  PRE_DIGITAL_PLATFORM_SLIDES[PRE_DIGITAL_PLATFORM_SLIDES.length - 1].id + 1;

const APPENDED_DIGITAL_PLATFORM_SLIDES: SlideDefinition[] = [
  {
    id: DIGITAL_PLATFORM_START_ID,
    number: String(DIGITAL_PLATFORM_START_ID).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Digital Platform — Landing Page Showcase',
    title: PRESENTATION_CONTENT.digitalPlatform.landingShowcase.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.landingShowcase.subtitle,
    theme: 'dark',
    morph: 'cover-rings',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 01 / 06`,
    summaryPoints: [
      `Landing Page URL: ${PRESENTATION_CONTENT.digitalPlatform.landingPageUrl}`,
      PRESENTATION_CONTENT.digitalPlatform.landingShowcase.captionAr,
    ],
    speakerNotes:
      'عرض بصري مباشر لتصميم صفحة الهبوط الرسمية (Landing Page) لأسمنت الميزان لإبراز الهوية البصرية دون الخلط بينها وبين المنصة الرئيسية.',
    layoutType: 'platform-landing-showcase',
  },
  {
    id: DIGITAL_PLATFORM_START_ID + 1,
    number: String(DIGITAL_PLATFORM_START_ID + 1).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Digital Platform — Overview',
    title: PRESENTATION_CONTENT.digitalPlatform.overview.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.overview.subtitle,
    theme: 'dark',
    morph: 'split-arc',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 02 / 06`,
    summaryPoints: [
      `${PRESENTATION_CONTENT.digitalPlatform.overview.b2c.title}: ${PRESENTATION_CONTENT.digitalPlatform.overview.b2c.description}`,
      `${PRESENTATION_CONTENT.digitalPlatform.overview.b2b.title}: ${PRESENTATION_CONTENT.digitalPlatform.overview.b2b.description}`,
      PRESENTATION_CONTENT.digitalPlatform.overview.adaptiveNoteAr,
    ],
    speakerNotes:
      'توضح كيف توفر منصة AL MEZAN الرقمية تجربتين متكاملتين داخل منصة واحدة تتكيف أدواتها وخدماتها مع احتياجات الأفراد (B2C) واحتياجات الشركات والمحترفين (B2B).',
    layoutType: 'platform-overview',
  },
  {
    id: DIGITAL_PLATFORM_START_ID + 2,
    number: String(DIGITAL_PLATFORM_START_ID + 2).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Digital Platform — B2C Experience',
    title: PRESENTATION_CONTENT.digitalPlatform.b2cSlide.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.b2cSlide.subtitle,
    theme: 'dark',
    morph: 'blueprint',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 03 / 06`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.digitalPlatform.b2cSlide.features.map(
        (f) => `${f.heading}: المشكلة: ${f.problem} الحل: ${f.solution} الفائدة: ${f.benefit}`
      ),
      `B2C Value: ${PRESENTATION_CONTENT.digitalPlatform.b2cSlide.valueSummary}`,
    ],
    speakerNotes:
      'تستعرض أدوات تجربة الأفراد (B2C) الفعلية في الموقع: Smart Selector وBuild Calculator وCement IQ & Cement 101 وBuy / Request مع توضيح المشكلة والحل والفائدة لكل أداة.',
    layoutType: 'platform-b2c',
  },
  {
    id: DIGITAL_PLATFORM_START_ID + 3,
    number: String(DIGITAL_PLATFORM_START_ID + 3).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Digital Platform — B2B Experience',
    title: PRESENTATION_CONTENT.digitalPlatform.b2bSlide.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.b2bSlide.subtitle,
    theme: 'dark',
    morph: 'pillars-grid',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 04 / 06`,
    summaryPoints: [
      ...PRESENTATION_CONTENT.digitalPlatform.b2bSlide.features.map(
        (f) => `${f.heading}: ${f.description}`
      ),
      `B2B Value: ${PRESENTATION_CONTENT.digitalPlatform.b2bSlide.valueSummary}`,
    ],
    speakerNotes:
      'تستعرض أدوات المحترفين والشركات (B2B) في المنصة الحالية وربط كل أداة بقيمتها العملية من الاختيار الفني وإدارة مساحة العمل والمخاطر إلى المتابعة والتوريد.',
    layoutType: 'platform-b2b',
  },
  {
    id: DIGITAL_PLATFORM_START_ID + 4,
    number: String(DIGITAL_PLATFORM_START_ID + 4).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Digital Platform — Value Created',
    title: PRESENTATION_CONTENT.digitalPlatform.valueSlide.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.valueSlide.subtitle,
    theme: 'dark',
    morph: 'balance-beam',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 05 / 06`,
    summaryPoints: PRESENTATION_CONTENT.digitalPlatform.valueSlide.groups.map(
      (g) => `${g.heading}: ${g.points.join(' ')}`
    ),
    speakerNotes:
      'توضح القيمة المتبادلة التي تخلقها المنصة الرقمية لكل من العملاء الأفراد (For B2C)، والشركات والمحترفين (For B2B)، وعلامة أسمنت الميزان (For AL MEZAN).',
    layoutType: 'platform-value',
  },
  {
    id: DIGITAL_PLATFORM_START_ID + 5,
    number: String(DIGITAL_PLATFORM_START_ID + 5).padStart(2, '0'),
    chapter: 'digital-platform',
    chapterLabel: 'Explore AL MEZAN',
    title: PRESENTATION_CONTENT.digitalPlatform.exploreSlide.title,
    subtitle: PRESENTATION_CONTENT.digitalPlatform.exploreSlide.subtitle,
    theme: 'dark',
    morph: 'closing',
    kicker: `${PRESENTATION_CONTENT.digitalPlatform.sectionTitle} · 06 / 06`,
    summaryPoints: PRESENTATION_CONTENT.digitalPlatform.exploreSlide.platforms.map(
      (p) => `${p.label} (${p.url}): ${p.description}`
    ),
    speakerNotes:
      'الشريحة الختامية لدعوة لجنة التحكيم لتجربة كل من صفحة الهبوط (Landing Page) والمنصة الرقمية الرئيسية (Main Website) عبر الروابط المباشرة أو مسح رموز QR Code.',
    layoutType: 'platform-explore',
  },
];

export const SLIDES: SlideDefinition[] = [
  ...PRE_DIGITAL_PLATFORM_SLIDES,
  ...APPENDED_DIGITAL_PLATFORM_SLIDES,
];
