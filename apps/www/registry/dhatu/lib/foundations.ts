// The size and line height of each type role, without a weight. Components use these so the text
// they render keeps whatever weight it inherits, and follows the theme's `--dhatu-*` type tokens.
export const typeScale = {
  caption: 'text-(length:--dhatu-caption) leading-(--dhatu-caption-leading)',
  label: 'text-(length:--dhatu-label) leading-(--dhatu-label-leading)',
  bodySmall: 'text-(length:--dhatu-body-small) leading-(--dhatu-body-small-leading)',
  body: 'text-(length:--dhatu-body) leading-(--dhatu-body-leading)',
  sectionTitle: 'text-(length:--dhatu-section-title) leading-(--dhatu-section-title-leading)',
  pageTitle: 'text-(length:--dhatu-page-title) leading-(--dhatu-page-title-leading)',
} as const;

// Type roles describe visual hierarchy independently of the element's HTML semantics.
export const typography = {
  caption: `${typeScale.caption} font-normal`,
  label: `${typeScale.label} font-medium`,
  bodySmall: `${typeScale.bodySmall} font-normal`,
  body: `${typeScale.body} font-normal`,
  sectionTitle: `${typeScale.sectionTitle} font-semibold`,
  pageTitle: `${typeScale.pageTitle} font-semibold tracking-tight`,
} as const;
