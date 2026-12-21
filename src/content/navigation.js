import { productDetails, productFamilies } from './siteData'

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Company', id: 'company', path: '/about', children: [
    { label: 'About Patsonic', path: '/about' },
    { label: 'Our leadership', path: '/about/leadership' },
    { label: 'Careers & opportunities', path: '/careers' },
  ] },
  { label: 'Products & solutions', navLabel: 'Products', id: 'products', path: '/products', children: productFamilies.map((family) => ({
    label: family.name, path: `/products/${family.slug}`, icon: family.icon,
    children: productDetails.filter((detail) => detail.family === family.slug).map((detail) => ({
      label: { 'pcc-panel': 'PCC - Power control centres', 'mcc-panel': 'MCC - Motor control centres', 'apfc-panel': 'APFC - Power-factor correction', 'amf-panel': 'AMF - Standby power transfer', 'bus-ducts': 'Bus ducts', 'dcs-systems': 'DCS - Distributed control systems', 'plc-systems': 'PLC - Machine & process control', 'hmi-scada': 'HMI & SCADA visualization', 'vfd-drives': 'VFD - Variable-frequency drives' }[detail.slug],
      path: `/products/${family.slug}/${detail.slug}`,
    })),
  })) },
  { label: 'Services', id: 'services', path: '/services', children: [
    { label: 'All engineering services', path: '/services' },
    { label: 'Engineering & consultancy', path: '/services/consultancy' },
    { label: 'Industrial services & support', path: '/services/industrial' },
  ] },
  { label: 'Projects & industries', navLabel: 'Projects', path: '/projects' },
  { label: 'Product gallery', navLabel: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export function isNavigationActive(item, pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return path === item.path || item.children?.some((child) => isNavigationActive(child, path)) || false
}
