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
  {
    app: "Zakio",
    roles: [
      { name: { en: "Agency teams", ar: "فرق الوكالات" }, does: { en: "Schedule posts and answer the shared inbox", ar: "يجدولون المنشورات ويردّون من صندوق مشترك" } },
      { name: { en: "Approvers", ar: "من يوافق" }, does: { en: "Approve posts before they go out", ar: "يوافقون على المنشور قبل نشره" } },
    ],
  },
];

export type IntegrationIcon =
  | "map" | "video" | "screen" | "flame" | "bell" | "whatsapp" | "meta" | "bot" | "database" | "lock"
  | "key" | "qr" | "sheet" | "braces" | "radio" | "mail" | "link" | "bug" | "test" | "server";

/** Third-party services and platform features. Sources: portfolio.ts stacks and each app's pubspec.yaml. */
export const integrations: { id: string; icon: IntegrationIcon; name: T; apps: string[] }[] = [
  { id: "maps", icon: "map", name: { en: "Google Maps and Places", ar: "خرائط Google والأماكن" }, apps: ["Aklat24", "Mapy"] },
  { id: "zoom", icon: "video", name: { en: "Zoom Video SDK", ar: "Zoom Video SDK" }, apps: ["MedMeets"] },
  { id: "webrtc", icon: "screen", name: { en: "WebRTC calls and screen sharing", ar: "مكالمات WebRTC ومشاركة الشاشة" }, apps: ["MedMeets"] },
  { id: "firebase", icon: "flame", name: { en: "Firebase Auth, Firestore, Analytics", ar: "Firebase: الدخول وFirestore والتحليلات" }, apps: ["H1 SMS", "H1 Mail", "H1 Assignment", "Mapy", "Wonder Beauties", "Aklat24"] },
  { id: "push", icon: "bell", name: { en: "Push notifications", ar: "الإشعارات" }, apps: ["MedMeets", "Aklat24", "Returnly Hotel", "Jeebtak", "H1 Mail"] },
  { id: "whatsapp", icon: "whatsapp", name: { en: "WhatsApp Cloud API", ar: "WhatsApp Cloud API" }, apps: ["Farahna", "Zakio"] },
  { id: "meta", icon: "meta", name: { en: "Meta APIs: Facebook, Instagram", ar: "واجهات Meta: فيسبوك وإنستغرام" }, apps: ["Zakio"] },
  { id: "mcp", icon: "bot", name: { en: "MCP with OAuth 2.1 for Claude and ChatGPT", ar: "MCP مع OAuth 2.1 لـ Claude وChatGPT" }, apps: ["Zakio"] },
  { id: "offline", icon: "database", name: { en: "Offline database and sync", ar: "قاعدة بيانات دون اتصال ومزامنة" }, apps: ["Jeebtak"] },
  { id: "security", icon: "lock", name: { en: "Encryption, PIN and biometric lock", ar: "التشفير وقفل PIN والبصمة" }, apps: ["H1 SMS", "H1 Mail", "Jeebtak"] },
  { id: "auth", icon: "key", name: { en: "OTP and Google sign-in", ar: "الدخول برمز OTP وحساب Google" }, apps: ["Returnly Hotel", "Jeebtak"] },
  { id: "qr", icon: "qr", name: { en: "QR codes and scanning", ar: "رموز QR والمسح" }, apps: ["MedMeets", "Jeebtak"] },
  { id: "reports", icon: "sheet", name: { en: "Receipt scanning, PDF and Excel", ar: "مسح الإيصالات وتقارير PDF وExcel" }, apps: ["Jeebtak"] },
  { id: "api", icon: "braces", name: { en: "GraphQL and REST APIs", ar: "واجهات GraphQL وREST" }, apps: ["Mapy", "Aklat24", "Returnly Hotel"] },
  { id: "realtime", icon: "radio", name: { en: "Real-time updates", ar: "تحديثات لحظية" }, apps: ["H1 Assignment", "MedMeets"] },
  { id: "imap", icon: "mail", name: { en: "Email over IMAP", ar: "البريد عبر IMAP" }, apps: ["H1 Mail"] },
  { id: "links", icon: "link", name: { en: "Deep links", ar: "الروابط العميقة" }, apps: ["Aklat24", "Jeebtak"] },
  { id: "supabase", icon: "server", name: { en: "Supabase with row-level security", ar: "Supabase مع صلاحيات على مستوى الصف" }, apps: ["Farahna"] },
  { id: "sentry", icon: "bug", name: { en: "Crash reports with Sentry", ar: "تقارير الأعطال عبر Sentry" }, apps: ["Jeebtak"] },
  { id: "tests", icon: "test", name: { en: "Automated app tests", ar: "اختبارات آلية للتطبيق" }, apps: ["Aklat24", "Jeebtak"] },
];
