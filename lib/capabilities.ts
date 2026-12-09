import type { Locale } from "./portfolio";

type T = Record<Locale, string>;

/** Apps where several kinds of user share one app. Sources: project descriptions in portfolio.ts. */
export const multiRoleApps: { app: string; roles: { name: T; does: T }[] }[] = [
  {
    app: "Returnly Hotel",
    roles: [
      { name: { en: "Housekeeping", ar: "موظفو التنظيف" }, does: { en: "Report items from the rooms with a photo", ar: "يبلّغون عن الأغراض من الغرف مع صورة" } },
      { name: { en: "Managers", ar: "المدراء" }, does: { en: "Track every item, manage staff and rooms", ar: "يتابعون كل غرض ويديرون الموظفين والغرف" } },
    ],
  },
  {
    app: "MedMeets",
    roles: [
      { name: { en: "Providers", ar: "مقدمو الخدمة" }, does: { en: "Set availability and run video meetings", ar: "يحددون أوقاتهم ويديرون اجتماعات الفيديو" } },
      { name: { en: "Partners", ar: "الشركاء" }, does: { en: "Book video or onsite meetings, check in by QR", ar: "يحجزون اجتماعاً بالفيديو أو حضورياً ويسجلون الدخول برمز QR" } },
    ],
  },
  {
    app: "Aklat24",
    roles: [
      { name: { en: "Meal seekers", ar: "الباحثون عن وجبات" }, does: { en: "Find meals near them on the map", ar: "يجدون الوجبات القريبة على الخريطة" } },
      { name: { en: "Food providers", ar: "مقدمو الطعام" }, does: { en: "Share meals instead of wasting them", ar: "يشاركون الوجبات بدل هدرها" } },
    ],
  },
  {
    app: "Wonder Beauties",
    roles: [
      { name: { en: "Customers", ar: "العملاء" }, does: { en: "Ask for a free skin or hair consultation", ar: "يطلبون استشارة مجانية للبشرة أو الشعر" } },
      { name: { en: "Pharmacists and doctors", ar: "الصيادلة والأطباء" }, does: { en: "Answer and recommend products", ar: "يجيبون ويقترحون المنتجات" } },
    ],
  },
  {
    app: "Farahna",
    roles: [
      { name: { en: "Hosts", ar: "أصحاب الحفل" }, does: { en: "Edit an invitation and send it on WhatsApp", ar: "يعدّلون الدعوة ويرسلونها عبر واتساب" } },
      { name: { en: "Guests", ar: "الضيوف" }, does: { en: "Reply, attend, and get a seat", ar: "يردّون ويحضرون ويأخذون مقعداً" } },
      { name: { en: "Admins", ar: "الإدارة" }, does: { en: "Run templates and the platform", ar: "يديرون القوالب والمنصة" } },
    ],
  },
];

export type IntegrationIcon =
  | "map" | "video" | "screen" | "flame" | "bell" | "whatsapp" | "meta" | "bot" | "database" | "lock"
  | "key" | "qr" | "sheet" | "braces" | "radio" | "mail" | "link" | "test" | "send" | "sparkles"
  | "chat" | "pin" | "cart" | "calendar" | "pdf" | "lang"
  | "coupon" | "camera" | "star" | "heart" | "moon" | "alarm" | "update" | "chart" | "widget" | "rocket";

/**
 * Third-party services and platform features.
 * Checked in code (2026-12-09): Aklat24, Returnly Hotel, MedMeets, Jeebtak, Farahna, Zakio.
 * No code on this machine: H1 SMS, H1 Mail, H1 Assignment, Mapy, Wonder Beauties; those rows come from
 * their store listings (portfolio.ts) and Omar.
 */
export const integrations: { id: string; icon: IntegrationIcon; name: T; apps: string[] }[] = [
  { id: "maps", icon: "map", name: { en: "Google Maps and Places", ar: "خرائط Google والأماكن" }, apps: ["Aklat24", "Returnly Hotel", "Mapy"] },
  { id: "zoom", icon: "video", name: { en: "Zoom Video SDK", ar: "Zoom Video SDK" }, apps: ["MedMeets"] },
  { id: "webrtc", icon: "screen", name: { en: "WebRTC calls and screen sharing", ar: "مكالمات WebRTC ومشاركة الشاشة" }, apps: ["MedMeets"] },
  { id: "firebase", icon: "flame", name: { en: "Firebase: Auth, Firestore, Cloud Messaging", ar: "Firebase: الدخول وFirestore والإشعارات" }, apps: ["Aklat24", "MedMeets", "Jeebtak", "H1 SMS", "H1 Mail", "H1 Assignment", "Mapy", "Wonder Beauties"] },
  { id: "chat", icon: "chat", name: { en: "Real-time in-app chat", ar: "محادثة لحظية داخل التطبيق" }, apps: ["Aklat24", "MedMeets"] },
  { id: "push", icon: "bell", name: { en: "Push notifications", ar: "الإشعارات" }, apps: ["MedMeets", "Aklat24", "Returnly Hotel", "Jeebtak", "H1 Mail", "Zakio"] },
  { id: "whatsapp", icon: "whatsapp", name: { en: "WhatsApp Cloud API", ar: "WhatsApp Cloud API" }, apps: ["Farahna", "Zakio"] },
  { id: "meta", icon: "meta", name: { en: "Meta APIs: Facebook, Instagram", ar: "واجهات Meta: فيسبوك وإنستغرام" }, apps: ["Zakio"] },
  { id: "social", icon: "send", name: { en: "Telegram and YouTube APIs", ar: "واجهات Telegram وYouTube" }, apps: ["Zakio"] },
  { id: "ai", icon: "sparkles", name: { en: "AI assistant with automatic model fallback", ar: "مساعد ذكاء اصطناعي ينتقل تلقائياً لنموذج بديل" }, apps: ["Zakio"] },
  { id: "mcp", icon: "bot", name: { en: "MCP with OAuth 2.1 for Claude and ChatGPT", ar: "MCP مع OAuth 2.1 لـ Claude وChatGPT" }, apps: ["Zakio"] },
  { id: "offline", icon: "database", name: { en: "Offline database and sync", ar: "قاعدة بيانات دون اتصال ومزامنة" }, apps: ["Jeebtak"] },
  { id: "pin", icon: "pin", name: { en: "App lock with PIN and biometrics", ar: "قفل التطبيق برمز PIN والبصمة" }, apps: ["Jeebtak", "H1 SMS", "H1 Mail"] },
  { id: "security", icon: "lock", name: { en: "Encrypted data on the device", ar: "تشفير البيانات على الجهاز" }, apps: ["Jeebtak", "Aklat24", "Returnly Hotel", "MedMeets", "Wonder Beauties", "Mapy", "H1 SMS", "H1 Mail", "H1 Assignment"] },
  { id: "otp", icon: "key", name: { en: "OTP sign-in", ar: "تسجيل الدخول برمز OTP" }, apps: ["Aklat24", "Returnly Hotel", "MedMeets", "Jeebtak", "Zakio", "Wonder Beauties", "Mapy", "H1 SMS", "H1 Mail", "H1 Assignment"] },
  { id: "google", icon: "key", name: { en: "Google sign-in and two-step verification", ar: "الدخول بحساب Google والتحقق بخطوتين" }, apps: ["Jeebtak", "Zakio"] },
  { id: "qr", icon: "qr", name: { en: "QR codes and scanning", ar: "رموز QR والمسح" }, apps: ["MedMeets", "Jeebtak", "Farahna"] },
  { id: "pdf", icon: "pdf", name: { en: "PDF reports and export", ar: "تقارير PDF وتصديرها" }, apps: ["Jeebtak", "Returnly Hotel", "Zakio", "Farahna"] },
  { id: "reports", icon: "sheet", name: { en: "Receipt scanning and Excel export", ar: "مسح الإيصالات وتصدير Excel" }, apps: ["Jeebtak"] },
  { id: "api", icon: "braces", name: { en: "GraphQL and REST APIs", ar: "واجهات GraphQL وREST" }, apps: ["Mapy", "Aklat24", "Returnly Hotel", "Wonder Beauties", "MedMeets", "Jeebtak"] },
  { id: "realtime", icon: "radio", name: { en: "Real-time updates", ar: "تحديثات لحظية" }, apps: ["H1 Assignment", "MedMeets", "Zakio"] },
  { id: "imap", icon: "mail", name: { en: "Email: one-time codes and IMAP mailboxes", ar: "البريد: رموز التحقق وصناديق IMAP" }, apps: ["Aklat24", "Returnly Hotel", "MedMeets", "Jeebtak", "Zakio", "Wonder Beauties", "Mapy", "H1 SMS", "H1 Mail", "H1 Assignment"] },
  { id: "links", icon: "link", name: { en: "Deep links: share products and profiles in and out of the app", ar: "روابط عميقة: مشاركة المنتجات والحسابات داخل التطبيق وخارجه" }, apps: ["Aklat24", "Jeebtak"] },
  { id: "store", icon: "cart", name: { en: "Shopping: cart and orders", ar: "التسوق: السلة والطلبات" }, apps: ["Aklat24", "Wonder Beauties"] },
  { id: "booking", icon: "calendar", name: { en: "Booking and scheduling: consultations, meetings", ar: "الحجز والمواعيد: استشارات واجتماعات" }, apps: ["MedMeets", "Wonder Beauties", "H1 Assignment"] },
  { id: "i18n", icon: "lang", name: { en: "Arabic and English, right-to-left and left-to-right", ar: "العربية والإنكليزية، من اليمين ومن اليسار" }, apps: ["Aklat24", "Returnly Hotel", "MedMeets", "Jeebtak", "Zakio", "Farahna", "Wonder Beauties", "Mapy", "H1 SMS", "H1 Mail", "H1 Assignment"] },
  { id: "coupons", icon: "coupon", name: { en: "Coupons and discount codes", ar: "كوبونات وأكواد خصم" }, apps: ["Aklat24", "Wonder Beauties", "MedMeets"] },
  { id: "camera", icon: "camera", name: { en: "Camera and photo upload with crop and compression", ar: "الكاميرا ورفع الصور مع القص والضغط" }, apps: ["Aklat24", "Returnly Hotel", "MedMeets", "Jeebtak", "Wonder Beauties", "Mapy"] },
  { id: "reviews", icon: "star", name: { en: "Star ratings and reviews", ar: "تقييمات ومراجعات بالنجوم" }, apps: ["Aklat24"] },
  { id: "social-feed", icon: "heart", name: { en: "Likes, comments and follows", ar: "إعجاب وتعليق ومتابعة" }, apps: ["Aklat24"] },
  { id: "dark", icon: "moon", name: { en: "Dark mode", ar: "الوضع الليلي" }, apps: ["Returnly Hotel", "MedMeets", "Jeebtak", "Mapy", "H1 SMS", "H1 Mail", "H1 Assignment", "Zakio"] },
  { id: "reminders", icon: "alarm", name: { en: "Scheduled reminders", ar: "تذكيرات مجدولة" }, apps: ["Jeebtak"] },
  { id: "force-update", icon: "update", name: { en: "Forced update when a new version ships", ar: "تحديث إجباري عند صدور نسخة جديدة" }, apps: ["Aklat24", "Jeebtak", "MedMeets", "Returnly Hotel"] },
  { id: "charts", icon: "chart", name: { en: "Charts and dashboards in the app", ar: "رسوم بيانية ولوحات أرقام داخل التطبيق" }, apps: ["Jeebtak", "Returnly Hotel"] },
  { id: "widget", icon: "widget", name: { en: "Home screen widgets", ar: "ودجت على الشاشة الرئيسية" }, apps: ["MedMeets", "Returnly Hotel"] },
  { id: "release", icon: "rocket", name: { en: "Published to the App Store and Google Play myself", ar: "نشرتها بنفسي على App Store وGoogle Play" }, apps: ["MedMeets", "Returnly Hotel", "Jeebtak"] },
  { id: "tests", icon: "test", name: { en: "App test automation: Patrol and integration tests", ar: "أتمتة اختبار التطبيقات: Patrol واختبارات التكامل" }, apps: ["Aklat24", "Jeebtak", "Returnly Hotel", "MedMeets"] },
];
