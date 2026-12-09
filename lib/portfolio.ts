export type Locale = "en" | "ar";

type LocalizedText = Record<Locale, string>;

export type PortfolioProject = {
  name: string;
  role: LocalizedText;
  description: LocalizedText;
  impact: LocalizedText;
  stack: string[];
  icon: string;
  screenshots: string[];
  playStore?: string;
  appStore?: string;
  website?: string;
  web?: boolean;
  hidden?: boolean;
};

export type ExperienceItem = {
  company: string;
  location: LocalizedText;
  role: LocalizedText;
  period: string;
  points: LocalizedText[];
};

export type SkillGroup = {
  title: LocalizedText;
  items: string[];
};

export const profile = {
  name: "Omar Tarboush",
  title: {
    en: "Senior Flutter Developer",
    ar: "مطور Flutter أول",
  },
  secondaryTitle: {
    en: "AI Graduate",
    ar: "خريج اختصاص الذكاء الاصطناعي",
  },
  email: "omartarboush191@gmail.com",
  phone: "+963 941 717 409",
  linkedin: "Omar Tarboush",
  linkedinUrl: "https://sy.linkedin.com/in/omar-tarboush",
  portfolio: "https://omartarboush.github.io/portfolio/",
  location: {
    en: "Damascus, Syria",
    ar: "دمشق، سوريا",
  },
  education: {
    en: "BSc Information Technology, AI major - Arab International University",
    ar: "بكالوريوس تكنولوجيا المعلومات، اختصاص الذكاء الاصطناعي - الجامعة العربية الدولية",
  },
  languages: {
    en: "Arabic native, English good",
    ar: "العربية لغة أم، والإنجليزية جيدة",
  },
  summary: {
    en: "Senior Flutter developer and AI graduate with 4+ years of production mobile experience and 12+ apps shipped across the UAE, Saudi Arabia, and Syria. Strong in Flutter, GetX, Riverpod, BLoC, Dio, Firebase, offline-first sync, REST/GraphQL, WebRTC video calls, notifications, deep linking, secure access, and Patrol automated testing, plus personal projects that add backend and web experience with NestJS, ASP.NET Core, Supabase, and Next.js.",
    ar: "مطور Flutter أول وخريج ذكاء اصطناعي بخبرة 4+ سنوات في تطبيقات الموبايل الإنتاجية وأكثر من 12 تطبيقاً منشوراً ضمن الإمارات والسعودية وسوريا. أعمل على Flutter وGetX وRiverpod وBLoC وDio وFirebase والمزامنة دون اتصال وREST/GraphQL ومكالمات الفيديو WebRTC والتنبيهات والروابط العميقة والحماية واختبارات Patrol الآلية، إضافة إلى مشاريع شخصية تضيف خبرة في الخلفية والويب باستخدام NestJS وASP.NET Core وSupabase وNext.js.",
  },
};

export const roles = [
  {
    title: {
      en: "Production Flutter Development",
      ar: "تطوير Flutter إنتاجي",
    },
    text: {
      en: "Build and maintain store-ready mobile apps with polished user flows, scalable state management, and reliable release behavior.",
      ar: "بناء وصيانة تطبيقات موبايل جاهزة للنشر مع تدفقات مستخدم مصقولة وإدارة حالة قابلة للتوسع وسلوك إطلاق موثوق.",
    },
  },
  {
    title: {
      en: "Firebase & API Systems",
      ar: "أنظمة Firebase وواجهات API",
    },
    text: {
      en: "Integrate Firebase Auth, Firestore, Analytics, Messaging, REST APIs, GraphQL, SQL views, and backend-facing data flows.",
      ar: "دمج Firebase Auth وFirestore وAnalytics وMessaging وREST APIs وGraphQL وSQL views وتدفقات البيانات المرتبطة بالخلفية.",
    },
  },
  {
    title: {
      en: "Secure Product Workflows",
      ar: "تدفقات منتجات آمنة",
    },
    text: {
      en: "Implement secure access patterns such as PIN entry, encryption, role-based permissions, cloud backup, and account restrictions.",
      ar: "تنفيذ أنماط وصول آمنة مثل PIN والتشفير والصلاحيات حسب الدور والنسخ الاحتياطي السحابي وقيود الحسابات.",
    },
  },
  {
    title: {
      en: "Delivery & Team Coordination",
      ar: "التسليم وتنسيق الفريق",
    },
    text: {
      en: "Plan schedules, delegate tasks, coordinate cross-functional delivery, and support legacy codebases without breaking production flows.",
      ar: "تخطيط الجداول وتوزيع المهام وتنسيق التسليم بين الفرق ودعم الأنظمة القديمة دون كسر التدفقات الإنتاجية.",
    },
  },
];

export const projects: PortfolioProject[] = [
  {
    name: "Jeebtak",
    role: {
      en: "Personal project · Shop accounting app",
      ar: "مشروع شخصي · تطبيق محاسبة للمتاجر",
    },
    description: {
      en: "Arabic-first shop accounting and money management app with multi-currency wallets shared across workspaces, cashbox, debts, recurring entries, reminders, receipt scanning, charts, and PDF/Excel reports. Works fully offline and syncs with its own backend.",
      ar: "تطبيق محاسبة وإدارة أموال للمتاجر بالعربية أولاً مع محافظ متعددة العملات قابلة للمشاركة بين مساحات العمل وصندوق وديون وقيود متكررة وتذكيرات ومسح إيصالات ورسوم بيانية وتقارير PDF/Excel. يعمل دون اتصال بالكامل ويتزامن مع خادمه الخاص.",
    },
    impact: {
      en: "Built it end to end: Flutter app with a Drift offline mirror and outbox sync engine, NestJS + Prisma + PostgreSQL backend, admin panel, and landing site, covered by 1,200+ automated tests.",
      ar: "بنيته من البداية للنهاية: تطبيق Flutter مع نسخة Drift دون اتصال ومحرك مزامنة، وخادم NestJS + Prisma + PostgreSQL، ولوحة إدارة وموقع تعريفي، مع أكثر من 1,200 اختبار آلي.",
    },
    stack: ["Flutter", "GetX", "Drift", "NestJS", "PostgreSQL"],
    icon: "/uploads/projects/jeebtak-icon.svg",
    screenshots: [
      "/uploads/projects/jeebtak-1.png",
      "/uploads/projects/jeebtak-2.png",
      "/uploads/projects/jeebtak-3.png",
    ],
    website: "https://jeebtak.com/",
  },
  {
    name: "Returnly Hotel",
    role: {
      en: "Hotel Lost & Found App",
      ar: "تطبيق المفقودات للفنادق",
    },
    description: {
      en: "Bilingual app for hotel staff to report lost, found, and damaged items from guest rooms with photos, while managers track every item to resolution from a live dashboard.",
      ar: "تطبيق ثنائي اللغة لموظفي الفنادق للإبلاغ عن المفقودات والأغراض التالفة في غرف الضيوف مع الصور، بينما يتابع المدراء كل غرض حتى حله من لوحة إحصائيات مباشرة.",
    },
    impact: {
      en: "Sole developer. Built the employee and admin apps: email/phone login with OTP, photo reports, item status tracking, staff and room management, notifications, light/dark themes, and full RTL. Published on both stores.",
      ar: "المطور الوحيد. بناء تطبيقي الموظف والمدير: تسجيل دخول بالبريد أو الهاتف مع OTP وتقارير بالصور وتتبع حالة الأغراض وإدارة الموظفين والغرف والتنبيهات والوضع الفاتح والداكن ودعم RTL كامل. منشور على المتجرين.",
    },
    stack: ["Flutter", "GetX", "Dio", "OTP auth"],
    icon: "/uploads/projects/returnly-icon.png",
    screenshots: [
      "/uploads/projects/returnly-1.png",
      "/uploads/projects/returnly-2.png",
      "/uploads/projects/returnly-3.png",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.returnly.hotel",
    appStore: "https://apps.apple.com/us/app/returnly-hotel/id6776653278",
  },
  {
    name: "MedMeets",
    role: {
      en: "Healthcare Meetings App",
      ar: "تطبيق مواعيد صحية",
    },
    description: {
      en: "Two-role healthcare platform where providers and partners discover clinics, manage availability, book video or onsite meetings with coupons, and check in with QR codes.",
      ar: "منصة صحية بدورين يكتشف فيها مقدمو الخدمة والشركاء العيادات ويديرون أوقات التوفر ويحجزون اجتماعات فيديو أو حضورية مع كوبونات ويسجلون الدخول برمز QR.",
    },
    impact: {
      en: "Sole developer. Built role-based flows, calendar and booking, WebRTC video calls with screen sharing, push notifications, and bilingual English/Arabic UI.",
      ar: "المطور الوحيد. بناء تدفقات حسب الدور والتقويم والحجز ومكالمات فيديو WebRTC مع مشاركة الشاشة والتنبيهات وواجهة ثنائية اللغة.",
    },
    stack: ["Flutter", "GetX", "WebRTC", "Firebase Messaging"],
    icon: "/uploads/projects/medmeets-icon.png",
    screenshots: [],
  },
  {
    name: "H1 SMS",
    role: {
      en: "Unified SMS Manager",
      ar: "مدير رسائل SMS موحد",
    },
    description: {
      en: "Unifies SMS communication from multiple numbers in one protected interface with cloud backup, PIN access, encrypted data, and organized message workflows.",
      ar: "يوحد رسائل SMS من عدة أرقام داخل واجهة محمية مع نسخ احتياطي سحابي ودخول PIN وتشفير للبيانات وتنظيم لتدفقات الرسائل.",
    },
    impact: {
      en: "Implemented protected messaging flows, cloud backup, PIN access, and encrypted data handling for shared SMS channels.",
      ar: "تنفيذ تدفقات رسائل محمية ونسخ احتياطي سحابي ودخول PIN ومعالجة مشفرة للبيانات ضمن قنوات SMS المشتركة.",
    },
    stack: ["Flutter", "Firebase", "Encryption", "Cloud backup"],
    icon: "/uploads/projects/h1-sms-icon.png",
    screenshots: [
      "/uploads/projects/h1-sms-1.png",
      "/uploads/projects/h1-sms-2.png",
      "/uploads/projects/h1-sms-3.png",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.wealthcoders.h1sms",
    appStore: "https://apps.apple.com/sa/app/h1-sms/id6737338273",
  },
  {
    name: "H1 Mail",
    role: {
      en: "Secure Multi-Account Email",
      ar: "بريد آمن متعدد الحسابات",
    },
    description: {
      en: "Brings multiple mailboxes into one protected app with PIN login, encryption, mailbox restrictions, notification flows, and multi-account organization.",
      ar: "يجمع عدة صناديق بريد في تطبيق محمي مع تسجيل دخول PIN وتشفير وقيود على الصناديق وتنبيهات وتنظيم للحسابات المتعددة.",
    },
    impact: {
      en: "Implemented mailbox separation, PIN access, notification flows, and encrypted multi-account handling.",
      ar: "تنفيذ فصل صناديق البريد ودخول PIN وتدفقات التنبيهات ومعالجة مشفرة للحسابات المتعددة.",
    },
    stack: ["Flutter", "IMAP", "Firebase", "Security"],
    icon: "/uploads/projects/h1-mail-icon.png",
    screenshots: [
      "/uploads/projects/h1-mail-1.png",
      "/uploads/projects/h1-mail-2.png",
      "/uploads/projects/h1-mail-3.png",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.wealthcoders.h1mail",
    appStore: "https://apps.apple.com/sa/app/h1-mail/id6504540125",
  },
  {
    name: "H1 Assignment",
    role: {
      en: "Team Task Platform",
      ar: "منصة مهام للفرق",
    },
    description: {
      en: "Organizes tasks, groups, meetings, role-based access, profiles, real-time updates, and powerful search for operational teams.",
      ar: "تنظم المهام والمجموعات والاجتماعات والصلاحيات حسب الدور والملفات الشخصية والتحديثات الفورية والبحث للفرق التشغيلية.",
    },
    impact: {
      en: "Built task, group, meeting, search, real-time, and role-based access flows for operational teams.",
      ar: "بناء تدفقات المهام والمجموعات والاجتماعات والبحث والتحديثات الفورية والصلاحيات حسب الدور للفرق التشغيلية.",
    },
    stack: ["Flutter", "Firebase", "RBAC", "Real-time"],
    icon: "/uploads/projects/h1-assignment-icon.png",
    screenshots: [
      "/uploads/projects/h1-assignment-1.png",
      "/uploads/projects/h1-assignment-2.png",
      "/uploads/projects/h1-assignment-3.png",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.wealthcoders.h1task",
    appStore: "https://apps.apple.com/sa/app/h1-assignment/id6478490331",
  },
  {
    name: "Aklat24",
    role: {
      en: "Meal-Sharing Marketplace",
      ar: "سوق مشاركة الوجبات",
    },
    description: {
      en: "Connects meal seekers with providers to reduce food waste and close the gap between daily food supply and consumption.",
      ar: "يربط الباحثين عن الوجبات مع المزودين للمساعدة في تقليل هدر الطعام وسد الفجوة بين العرض والاستهلاك اليومي.",
    },
    impact: {
      en: "Built meal discovery, maps, provider profiles, and food-sharing flows around REST APIs and GetX.",
      ar: "بناء اكتشاف الوجبات والخرائط وملفات مزودي الطعام وتدفقات المشاركة باستخدام REST APIs وGetX.",
    },
    stack: ["Flutter", "GetX", "Maps", "REST APIs"],
    icon: "/uploads/projects/aklat24-icon.png",
    screenshots: [
      "/uploads/projects/aklat24-1.jpg",
      "/uploads/projects/aklat24-2.jpg",
      "/uploads/projects/aklat24-3.jpg",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.inprosa.aklat24",
    appStore: "https://apps.apple.com/sa/app/aklat-24/id1616309043",
  },
  {
    name: "Mapy",
    role: {
      en: "Social Location App",
      ar: "تطبيق اجتماعي للمواقع",
    },
    description: {
      en: "A location-based social product with Instagram-like sharing, hidden gems discovery, maps, profile flows, and content exploration.",
      ar: "منتج اجتماعي يعتمد على الموقع مع مشاركة تشبه Instagram واكتشاف أماكن مميزة وخرائط وملفات شخصية واستكشاف محتوى.",
    },
    impact: {
      en: "Built maps, social sharing, profile flows, and GraphQL/Firebase integration for a location-based consumer product.",
      ar: "بناء الخرائط والمشاركة الاجتماعية وتدفقات الملفات الشخصية ودمج GraphQL وFirebase لمنتج اجتماعي يعتمد على الموقع.",
    },
    stack: ["Flutter", "Google Maps", "GraphQL", "Firebase"],
    icon: "/uploads/projects/mapy-icon.jpg",
    screenshots: [
      "/uploads/projects/mapy-1.jpg",
      "/uploads/projects/mapy-2.jpg",
      "/uploads/projects/mapy-3.jpg",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.ixcoders.mapy",
    appStore: "https://apps.apple.com/sa/app/mapy/id6446064290",
  },
  {
    name: "Wonder Beauties",
    role: {
      en: "Beauty Consultations",
      ar: "استشارات تجميل",
    },
    description: {
      en: "Free skin and hair consultations by pharmacists and doctors, with personalized product recommendations and a 4.8/5 satisfaction rating across thousands of orders.",
      ar: "استشارات مجانية للبشرة والشعر من صيادلة وأطباء مع توصيات منتجات مخصصة وتقييم رضا 4.8/5 عبر آلاف الطلبات.",
    },
    impact: {
      en: "Built product discovery, consultation, and recommendation flows for a beauty commerce product.",
      ar: "بناء تدفقات اكتشاف المنتجات والاستشارات والتوصيات لمنتج تجارة إلكترونية في مجال التجميل.",
    },
    stack: ["Flutter", "Firebase", "E-commerce", "Consultations"],
    icon: "/uploads/projects/wonder-beauties-icon.png",
    screenshots: [
      "/uploads/projects/wonder-beauties-1.png",
      "/uploads/projects/wonder-beauties-2.png",
      "/uploads/projects/wonder-beauties-3.png",
    ],
    playStore:
      "https://play.google.com/store/apps/details?id=com.wonderbeauties.app",
    appStore: "https://apps.apple.com/sa/app/wonder-beauties/id6472045044",
  },
  {
    name: "Farahna",
    role: {
      en: "Personal project · Digital invitations",
      ar: "مشروع شخصي · منصة دعوات رقمية",
    },
    description: {
      en: "Arabic platform for interactive digital invitations: hosts pick an animated template, edit it, send it to guests over WhatsApp, and track who replied, who attended, and where everyone sits.",
      ar: "منصة عربية للدعوات الرقمية التفاعلية: يختار صاحب المناسبة قالباً متحركاً ويعدله ويرسله لضيوفه عبر واتساب ويتابع من رد ومن حضر وأين يجلس كل ضيف.",
    },
    impact: {
      en: "Built the product: Next.js 16 with Supabase (PostgreSQL, row-level security, storage), WhatsApp Cloud API sending, RSVP and attendance tracking, automatic seating, and an admin dashboard.",
      ar: "بناء المنتج: Next.js 16 مع Supabase (PostgreSQL وحماية على مستوى الصفوف والتخزين) وإرسال عبر WhatsApp Cloud API وتتبع الردود والحضور وتوزيع مقاعد تلقائي ولوحة إدارة.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "WhatsApp API"],
    icon: "/uploads/projects/farahna-icon.png",
    screenshots: ["/uploads/projects/farahna-1.jpg"],
    website: "https://farah-na.com/",
    web: true,
  },
  {
    name: "Zakio",
    role: {
      en: "Personal project · Social media workspace",
      ar: "مشروع شخصي · منصة إدارة التواصل الاجتماعي",
    },
    description: {
      en: "Social media management for agencies and businesses: publishing and scheduling, a shared inbox for comments and messages, keyword auto-replies, approvals, and WhatsApp campaigns across Facebook, Instagram, WhatsApp, Telegram, and YouTube.",
      ar: "إدارة التواصل الاجتماعي للوكالات والشركات: نشر وجدولة وصندوق وارد مشترك للتعليقات والرسائل وردود تلقائية بالكلمات المفتاحية وموافقات وحملات واتساب عبر فيسبوك وإنستغرام وواتساب وتلغرام ويوتيوب.",
    },
    impact: {
      en: "Built with a partner: the bilingual web app and ASP.NET Core API, including an MCP connector with OAuth 2.1 that lets users work in Zakio from Claude or ChatGPT, and an in-app AI assistant that switches to a backup model when one fails.",
      ar: "بنيته مع شريك: تطبيق الويب ثنائي اللغة وخادم ASP.NET Core، بما فيه موصل MCP مع OAuth 2.1 يتيح للمستخدمين العمل داخل Zakio من Claude أو ChatGPT، ومساعد ذكاء اصطناعي داخل التطبيق ينتقل لنموذج بديل عند تعطّل أحدها.",
    },
    stack: ["Next.js", "ASP.NET Core", "Meta APIs", "MCP"],
    icon: "/uploads/projects/zakio-icon.png",
    screenshots: ["/uploads/projects/zakio-1.jpg"],
    website: "https://social-zakio.com/",
    web: true,
  },
  {
    name: "Ghassan Ahmad",
    role: {
      en: "Photographer Website",
      ar: "موقع مصور فوتوغرافي",
    },
    description: {
      en: "Bilingual Arabic/English website for a Damascus photographer with seasonal offers, work galleries, WhatsApp booking, localized SEO, and an admin dashboard for content and image management.",
      ar: "موقع ثنائي اللغة لمصور في دمشق مع عروض موسمية ومعارض أعمال وحجز عبر WhatsApp وSEO مترجم ولوحة إدارة للمحتوى والصور.",
    },
    impact: {
      en: "Delivered the public site and admin panel with localized SEO, image uploads, and per-locale content management.",
      ar: "تسليم الموقع العام ولوحة الإدارة مع SEO مترجم ورفع الصور وإدارة المحتوى لكل لغة.",
    },
    stack: ["Next.js", "TypeScript", "Prisma", "i18n"],
    icon: "/uploads/projects/ghassan-ahmad-icon.jpg",
    screenshots: ["/uploads/projects/ghassan-ahmad-1.png"],
    website: "https://ghassanahmadevents.com/",
    web: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "We Got Nerds",
    location: {
      en: "Dubai, United Arab Emirates",
      ar: "دبي، الإمارات العربية المتحدة",
    },
    role: {
      en: "Full-Time Flutter Developer",
      ar: "مطور Flutter بدوام كامل",
    },
    period: "Oct 2025 - Present",
    points: [
      {
        en: "Managed project timelines, delegated development tasks, and coordinated cross-functional delivery.",
        ar: "إدارة جداول المشاريع وتوزيع مهام التطوير وتنسيق التسليم بين فرق متعددة.",
      },
      {
        en: "Implemented Riverpod state management and optimized data queries for stronger app performance.",
        ar: "تنفيذ Riverpod لإدارة الحالة وتحسين استعلامات البيانات لدعم أداء أقوى للتطبيق.",
      },
      {
        en: "Integrated Firebase Auth, Firestore, Analytics, third-party REST APIs, Patrol automated app tests, widget tests, and integration tests.",
        ar: "دمج Firebase Auth وFirestore وAnalytics وREST APIs خارجية واختبارات تطبيقات آلية باستخدام Patrol واختبارات widgets واختبارات تكامل.",
      },
      {
        en: "Sole developer on Returnly Hotel, owning it from architecture to App Store and Google Play release: a bilingual lost-and-found app for hotel staff with OTP login, photo reports, and a manager dashboard.",
        ar: "المطور الوحيد لـ Returnly Hotel من المعمارية حتى النشر على App Store وGoogle Play: تطبيق ثنائي اللغة للمفقودات لموظفي الفنادق مع دخول OTP وتقارير بالصور ولوحة للمدير.",
      },
      {
        en: "Sole developer on MedMeets, a two-role healthcare meetings app with calendar booking, QR check-in, and WebRTC video calls with screen sharing.",
        ar: "المطور الوحيد لـ MedMeets، تطبيق مواعيد صحية بدورين مع حجز عبر التقويم وتسجيل دخول برمز QR ومكالمات فيديو WebRTC مع مشاركة الشاشة.",
      },
    ],
  },
  {
    company: "Freelance",
    location: {
      en: "Remote",
      ar: "عن بُعد",
    },
    role: {
      en: "Freelance Web Developer",
      ar: "مطور ويب مستقل",
    },
    period: "2025 - Present",
    points: [
      {
        en: "Designed and delivered a bilingual Arabic/English photographer website (Ghassan Ahmad) with seasonal offers, work galleries, WhatsApp booking, and localized SEO.",
        ar: "تصميم وتسليم موقع ثنائي اللغة لمصور (غسان أحمد) مع عروض موسمية ومعارض أعمال وحجز عبر WhatsApp وSEO مترجم.",
      },
      {
        en: "Built the full web stack with Next.js, TypeScript, and Prisma, including a database-backed admin dashboard with image uploads and per-locale SEO control.",
        ar: "بناء حزمة ويب كاملة باستخدام Next.js وTypeScript وPrisma تشمل لوحة إدارة مدعومة بقاعدة بيانات ورفع صور وتحكم SEO لكل لغة.",
      },
    ],
  },
  {
    company: "ANS Soft",
    location: {
      en: "Abu Dhabi, United Arab Emirates",
      ar: "أبوظبي، الإمارات العربية المتحدة",
    },
    role: {
      en: "Full-Time Flutter Developer",
      ar: "مطور Flutter بدوام كامل",
    },
    period: "Aug 2023 - Oct 2025",
    points: [
      {
        en: "Delivered and supported production mobile applications including Aklat24 and Mapy.",
        ar: "تسليم ودعم تطبيقات موبايل إنتاجية منها Aklat24 وMapy.",
      },
      {
        en: "Led special projects, planned schedules, supervised delivery work, and maintained large-scale legacy codebases.",
        ar: "قيادة مشاريع خاصة وتخطيط الجداول والإشراف على أعمال التسليم وصيانة قواعد كود قديمة واسعة.",
      },
      {
        en: "Built GetX architectures, SQL views, Firebase Messaging, deep links, GraphQL, REST APIs, and Patrol end-to-end automation tests.",
        ar: "بناء معماريات GetX وSQL views وFirebase Messaging والروابط العميقة وGraphQL وREST APIs واختبارات Patrol الآلية من طرف إلى طرف.",
      },
    ],
  },
  {
    company: "Seba School",
    location: {
      en: "Damascus, Syria",
      ar: "دمشق، سوريا",
    },
    role: {
      en: "Full-Time Flutter Developer / Programming Instructor",
      ar: "مطور Flutter ومدرب برمجة بدوام كامل",
    },
    period: "Sep 2023 - Sep 2024",
    points: [
      {
        en: "Taught programming fundamentals with a focus on Python and practical problem solving.",
        ar: "تدريس أساسيات البرمجة مع التركيز على Python وحل المشكلات العملي.",
      },
      {
        en: "Organized student competitions and learning events to encourage hands-on practice.",
        ar: "تنظيم مسابقات وفعاليات تعليمية للطلاب لتشجيع التطبيق العملي.",
      },
    ],
  },
  {
    company: "Goma Plus",
    location: {
      en: "Saudi Arabia",
      ar: "المملكة العربية السعودية",
    },
    role: {
      en: "Full-Time Flutter Developer",
      ar: "مطور Flutter بدوام كامل",
    },
    period: "May 2023 - Aug 2023",
    points: [
      {
        en: "Developed mobile apps using GetX and Firebase notifications.",
        ar: "تطوير تطبيقات موبايل باستخدام GetX وتنبيهات Firebase.",
      },
      {
        en: "Created stored procedures, database views, complex queries, and REST API integrations.",
        ar: "إنشاء stored procedures وdatabase views واستعلامات معقدة ودمج REST APIs.",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: {
      en: "Mobile",
      ar: "الموبايل",
    },
    items: ["Flutter", "Dart", "GetX", "Riverpod", "BLoC", "Dio", "Drift", "SQLCipher", "WebRTC", "Patrol tests", "Mockito", "Widget tests"],
  },
  {
    title: {
      en: "Web",
      ar: "الويب",
    },
    items: ["Next.js", "TypeScript", "React", "Prisma", "Tailwind CSS", "next-intl", "SEO"],
  },
  {
    title: {
      en: "Backend & Data",
      ar: "الخلفية والبيانات",
    },
    items: ["NestJS", "ASP.NET Core", "PostgreSQL", "Supabase", "Firebase", "Firestore", "SQL", "REST", "GraphQL", "Docker"],
  },
  {
    title: {
      en: "Product Systems",
      ar: "أنظمة المنتج",
    },
    items: [
      "Offline-first sync",
      "Push notifications",
      "Video calls",
      "WhatsApp Cloud API",
      "MCP / AI integrations",
      "Deep linking",
      "Google Maps",
      "In-app purchases",
      "Role-based access",
      "RBAC",
      "Real-time",
      "Cloud backup",
    ],
  },
  {
    title: {
      en: "Quality & Delivery",
      ar: "الجودة والتسليم",
    },
    items: [
      "Patrol automated app testing",
      "Testing",
      "Integration tests",
      "Debugging",
      "Git",
      "GitHub",
      "GitLab",
      "Legacy refactors",
      "Encryption",
      "E-commerce",
      "Consultations",
    ],
  },
];
