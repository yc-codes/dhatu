// Type roles describe visual hierarchy independently of the element's HTML semantics.
export const typography = {
  caption: 'text-(length:--dhatu-caption) leading-(--dhatu-caption-leading) font-normal',
  label: 'text-(length:--dhatu-label) leading-(--dhatu-label-leading) font-medium',
  bodySmall: 'text-(length:--dhatu-body-small) leading-(--dhatu-body-small-leading) font-normal',
  body: 'text-(length:--dhatu-body) leading-(--dhatu-body-leading) font-normal',
  sectionTitle: 'text-(length:--dhatu-section-title) leading-(--dhatu-section-title-leading) font-semibold',
  pageTitle: 'text-(length:--dhatu-page-title) leading-(--dhatu-page-title-leading) font-semibold tracking-tight',
} as const;
