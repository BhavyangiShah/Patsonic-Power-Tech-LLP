import { catalogCategories, partnerBrands, turnkeyItems } from './catalogData'

export const navigation = [
  { label: 'Home', path: '/' },
  {
    label: 'About us',
    id: 'about',
    path: '/about',
    children: [
      {
        label: 'About company, Vision & Leadership',
        path: '/about',
        icon: 'layers',
        children: [
          { label: 'About company', path: '/about#company' },
          { label: 'Vision, Mission & Milestone', path: '/about#vision-mission' },
          { label: 'Leadership', path: '/about#leadership' },
        ],
      },
      {
        label: 'Manufacturing & Quality',
        path: '/about/manufacturing',
        icon: 'factory',
        children: [
          { label: 'Manufacturing Excellence', path: '/about/manufacturing#excellence' },
          { label: 'Quality and Certification', path: '/about/manufacturing#quality' },
        ],
      },
      {
        label: 'Brochure',
        path: '/about/brochure',
        icon: 'download',
      },
    ],
  },
  {
    label: 'Products',
    id: 'products',
    path: '/products',
    children: catalogCategories.map((category) => ({
      label: category.name,
      path: `/catalog/${category.slug}`,
      icon: category.icon,
      children: category.items.length > 1
        ? category.items.map((item) => ({
          label: item.name,
          path: `/catalog/${category.slug}/${item.slug}`,
        }))
        : category.items.map((item) => ({
          label: item.name,
          path: `/catalog/${category.slug}/${item.slug}`,
        })),
    })),
  },
  {
    label: 'Partner',
    id: 'partner',
    path: '/partners/adcab',
    children: partnerBrands.map((brand) => ({
      label: brand.name,
      path: `/partners/${brand.slug}`,
      logo: brand.logo,
      children: brand.items.map((item) => ({
        label: item.name,
        path: `/partners/${brand.slug}#${item.slug}`,
      })),
    })),
  },
  {
    label: 'Services',
    id: 'services',
    path: '/services/industrial',
    children: [
      { label: 'Engineering & consultancy', path: '/services/consultancy' },
      { label: 'Services offered', path: '/services/industrial' },
      { label: 'Industries We serve', path: '/industries' },
    ],
  },
  {
    label: 'Turnkey Solution',
    id: 'turnkey',
    path: '/turnkey-solution',
    children: turnkeyItems.map((item) => ({
      label: item.title,
      path: `/turnkey-solution#${item.slug}`,
    })),
  },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export function isNavigationActive(item, pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const itemBase = item.path.split('#')[0]
  return path === itemBase || item.children?.some((child) => isNavigationActive(child, path)) || false
}
