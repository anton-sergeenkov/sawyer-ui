export const checkTheme = (
  theme: string | undefined,
  styles: { readonly [key: string]: string },
): string => {
  const mode = theme ? styles["item--" + theme] : ""
  return mode
}

// Адрес другого сайта: https://example.com или //example.com
export const checkIsExternal = (href: string): boolean =>
  /^(https?:)?\/\//i.test(href)
