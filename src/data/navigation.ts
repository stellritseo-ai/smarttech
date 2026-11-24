export type NavMenuId =
  | 'shop'
  | 'best-selling'
  | 'trending'
  | 'blog'
  | 'about'
  | 'policies';

export interface SubMenuItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface ShopCategoryGroup {
  id: string;
  title: string;
  href: string;
  iconKey:
    | 'smartphones'
    | 'pc-laptops'
    | 'home-improvement'
    | 'smart-home'
    | 'hobby-toys'
    | 'outdoor-camping';
  items: SubMenuItem[];
}

export const SHOP_CATEGORY_GROUPS: ShopCategoryGroup[] = [
  {
    id: 'smart-phones-accessories',
    title: 'Smart Phones & Accessories',
    href: '/categories/smartphones',
    iconKey: 'smartphones',
    items: [
      { label: 'Smart Phones', href: '/products?category=smartphones&search=Smart+Phones' },
      { label: 'Smart Watches', href: '/products?category=wearables&search=Smart+Watches' },
      { label: 'Tablets', href: '/products?search=Tablets' },
      { label: 'Charging Pad', href: '/products?category=accessories&search=Charging+Pad' },
      {
        label: 'Charging Accessories',
        href: '/products?category=accessories&search=Charging+Accessories',
      },
    ],
  },
  {
    id: 'pc-laptops-accessories',
    title: 'PC, Laptops Accessories',
    href: '/categories/laptops-computers',
    iconKey: 'pc-laptops',
    items: [
      { label: 'Laptops', href: '/products?category=laptops-computers&search=Laptops' },
      {
        label: 'Desktop Computers',
        href: '/products?category=laptops-computers&search=Desktop+Computers',
      },
      { label: 'Gaming Mouse', href: '/products?category=gaming-gear&search=Gaming+Mouse' },
      { label: 'Gaming Keyboards', href: '/products?category=gaming-gear&search=Gaming+Keyboards' },
      {
        label: 'Gaming Headphones',
        href: '/products?category=audio-entertainment&search=Gaming+Headphones',
      },
      { label: 'Gaming Consoles', href: '/products?category=gaming-gear&search=Gaming+Consoles' },
      { label: 'Gaming Furniture', href: '/products?category=gaming-gear&search=Gaming+Furniture' },
    ],
  },
  {
    id: 'home-improvement',
    title: 'Home Improvement',
    href: '/products?search=Home+Improvement',
    iconKey: 'home-improvement',
    items: [
      { label: 'LED Lamps & Lights', href: '/products?search=LED+Lamps' },
      { label: 'Solar Lamps', href: '/products?search=Solar+Lamps' },
      { label: 'Power Station', href: '/products?search=Power+Station' },
      { label: 'Shower', href: '/products?search=Shower' },
      { label: 'Indoor Gardening', href: '/products?search=Indoor+Gardening' },
      { label: 'Kitchen Gadgets', href: '/products?search=Kitchen+Gadgets' },
    ],
  },
  {
    id: 'smart-home',
    title: 'Smart Home',
    href: '/categories/smart-home',
    iconKey: 'smart-home',
    items: [
      { label: 'Smart Assistants', href: '/products?category=smart-home&search=Smart+Assistants' },
      { label: 'Smart TVs', href: '/products?category=smart-home&search=Smart+TVs' },
      {
        label: 'Smart Thermostats',
        href: '/products?category=smart-home&search=Smart+Thermostats',
      },
      { label: 'Smart Locks', href: '/products?category=smart-home&search=Smart+Locks' },
      { label: 'Other Accessories', href: '/categories/smart-home' },
    ],
  },
  {
    id: 'hobby-toys',
    title: 'Hobby & Toys',
    href: '/products?search=Hobby+Toys',
    iconKey: 'hobby-toys',
    items: [
      { label: 'Drones', href: '/products?search=Drones' },
      { label: 'Pet Gadgets', href: '/products?search=Pet+Gadgets' },
    ],
  },
  {
    id: 'outdoor-camping',
    title: 'Outdoor & Camping',
    href: '/products?search=Outdoor+Camping',
    iconKey: 'outdoor-camping',
    items: [{ label: 'Travel Outdoor Gadgets', href: '/products?search=Travel+Outdoor+Gadgets' }],
  },
];

export const BEST_SELLING_ITEMS: SubMenuItem[] = [
  {
    label: 'Smart Thermostat',
    href: '/products?category=smart-home&search=Smart+Thermostat',
    description: 'AI climate control & energy savings',
  },
  {
    label: 'Smart Assistants',
    href: '/products?category=smart-home&search=Smart+Assistants',
    description: 'Voice hubs for effortless automation',
  },
  {
    label: 'Tech Accessories',
    href: '/categories/accessories',
    description: 'GaN power, charging pads & daily gear',
  },
];

export const TRENDING_ITEMS: SubMenuItem[] = [
  {
    label: 'Bluetooth Speakers',
    href: '/products?category=audio-entertainment&search=Bluetooth+Speakers',
    description: 'Spatial sound & portable acoustics',
  },
  {
    label: 'Smart Locks',
    href: '/products?category=smart-home&search=Smart+Locks',
    description: 'Biometric & keyless home entry',
  },
  {
    label: 'SmartTechShopping',
    href: '/products',
    description: 'Signature curated flagship drops',
    badge: 'FEATURED',
  },
  {
    label: 'On Sale',
    href: '/products?sort=price-asc',
    description: 'Limited-time offers & exclusive deals',
    badge: 'SAVE',
  },
];

export const BLOG_MENU_ITEMS: {
  label: string;
  href: string;
  readTime: string;
  tag: string;
}[] = [
  {
    label: '13 Smart Home Technologies You Need to Make Your Life Easier.',
    href: '/blog/13-smart-home-technologies-to-make-your-life-easier',
    readTime: '7 min read',
    tag: 'Smart Living',
  },
  {
    label: '7 Smart Home Devices That Are Worth Every Cent',
    href: '/blog/7-smart-home-devices-worth-every-cent',
    readTime: '5 min read',
    tag: 'Buying Guide',
  },
  {
    label: '6 Ways A Smart Home Technology can Safeguard your Home',
    href: '/blog/6-ways-smart-home-technology-safeguards-your-home',
    readTime: '6 min read',
    tag: 'Home Safety',
  },
  {
    label: '4 Ways On How To Secure Your Smart Home and Protect It From Hackers',
    href: '/blog/4-ways-to-secure-your-smart-home-from-hackers',
    readTime: '5 min read',
    tag: 'Cybersecurity',
  },
  {
    label: '5 Good Reasons Why You Need To Invest in Smart Home Devices',
    href: '/blog/5-good-reasons-to-invest-in-smart-home-devices',
    readTime: '4 min read',
    tag: 'Insights',
  },
];

export const ABOUT_MENU_ITEMS: SubMenuItem[] = [
  {
    label: 'About Us',
    href: '/about',
    description: 'Our story, curation standards & warranty',
  },
  {
    label: 'Contact Us',
    href: '/contact',
    description: '24/7 support at Smarttechshopping1@gmail.com',
  },
];

export const POLICY_MENU_ITEMS: SubMenuItem[] = [
  {
    label: 'Privacy Policy',
    href: '/privacy',
    description: 'How we protect your personal data',
  },
  {
    label: 'Terms of Service',
    href: '/terms',
    description: 'Platform terms & purchase conditions',
  },
  {
    label: 'Return Policy',
    href: '/shipping-returns#returns',
    description: '30-day hassle-free return guarantee',
  },
  {
    label: 'Shipping Policy',
    href: '/shipping-returns#shipping',
    description: 'Worldwide express dispatch & tracking',
  },
];
