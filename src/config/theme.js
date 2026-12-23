/* src/config/theme.js */
const BASE_URL = import.meta.env.BASE_URL || '/';
export const THEME = {
    primary: '#ff8635',
    primaryHover: '#ff9b55',
    primaryDark: '#e46e22',
    primaryRgb: '255 134 53',
    primaryHoverRgb: '255 155 85',
    primaryDarkRgb: '228 110 34'
};

export const BRANDING = {
  productName: 'IMPACT',
  companyName: 'Newgen',
  companyLogo: `${BASE_URL}assets/logo/company-logo.svg`,
  productIcon: `${BASE_URL}assets/logo/product-icon.png`,
  favicon: `${BASE_URL}assets/logo/favicon.svg`,
};