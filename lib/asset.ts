const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(src: string) {
  return src.startsWith("/") ? `${siteBasePath}${src}` : src;
}
