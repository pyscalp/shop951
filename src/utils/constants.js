import { Home, Info, ShoppingCart, Image, Mail, Facebook, Instagram, Twitter, Users, Building, Globe, Zap, CreditCard, Package } from 'lucide-react';

/**
 * Navigation links for the header and footer.
 * @type {Array<Object>}
 */
export const NAV_LINKS = [
  { name: 'Beranda', path: '/', icon: Home },
  { name: 'Tentang Kami', path: '/about', icon: Info },
  { name: 'Layanan', path: '/services', icon: ShoppingCart },
  { name: 'Galeri', path: '/gallery', icon: Image },
  { name: 'Kontak', path: '/contact', icon: Mail },
];

/**
 * Social media links.
 * @type {Array<Object>}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com/tokosendal', icon: Facebook },
  { name: 'Instagram', url: 'https://instagram.com/tokosendal', icon: Instagram },
  { name: 'Twitter', url: 'https://twitter.com/tokosendal', icon: Twitter },
];

/**
 * Data for services offered.
 * @type {Array<Object>}
 */
export const SERVICES_DATA = [
  {
    title: 'Koleksi Terbaru',
    description: 'Selalu update dengan desain sandal terkini yang stylish dan nyaman.',
    icon: Zap,
  },
  {
    title: 'Kualitas Premium',
    description: 'Sandal dibuat dari bahan pilihan untuk daya tahan dan kenyamanan maksimal.',
    icon: CreditCard, // Using CreditCard as a symbol for premium/value
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Pesanan Anda akan tiba dengan aman dan cepat di depan pintu Anda.',
    icon: Package,
  },
];

/**
 * Data for team members.
 * @type {Array<Object>}
 */
export const TEAM_MEMBERS = [
  {
    name: 'Budi Santoso',
    role: 'Pendiri & CEO',
    image: '/images/sandal1.svg', // Placeholder image
    description: 'Visioner di balik Toko Sendal, memastikan setiap produk memenuhi standar kualitas tertinggi.',
  },
  {
    name: 'Siti Aminah',
    role: 'Kepala Desain',
    image: '/images/sandal2.svg', // Placeholder image
    description: 'Menciptakan desain-desain inovatif yang memadukan tren dan kenyamanan.',
  },
  {
    name: 'Joko Susilo',
    role: 'Manajer Operasional',
    image: '/images/sandal3.svg', // Placeholder image
    description: 'Mengelola rantai pasok dan logistik untuk pengiriman yang efisien.',
  },
];

/**
 * Testimonials from satisfied customers.
 * @type {Array<Object>}
 */
export const TESTIMONIALS = [
  {
    quote: 'Sandalnya nyaman banget, desainnya juga modern. Suka sekali!',
    author: 'Sarah M.',
  },
  {
    quote: 'Pelayanan cepat, kualitas sandal tidak diragukan lagi. Pasti beli lagi di sini.',
    author: 'Andi P.',
  },
  {
    quote: 'Akhirnya nemu toko sendal yang pas di hati dan di kaki. Rekomended!',
    author: 'Dewi S.',
  },
];

/**
 * Gallery images data.
 * @type {Array<Object>}
 */
export const GALLERY_IMAGES = [
  { src: '/images/sandal1.svg', alt: 'Sandal Casual Pria', category: 'Pria' },
  { src: '/images/sandal2.svg', alt: 'Sandal Wanita Elegan', category: 'Wanita' },
  { src: '/images/sandal3.svg', alt: 'Sandal Anak Lucu', category: 'Anak' },
  { src: '/images/sandal4.svg', alt: 'Sandal Outdoor Kuat', category: 'Pria' },
  { src: '/images/sandal5.svg', alt: 'Sandal Pantai Stylish', category: 'Wanita' },
  { src: '/images/sandal6.svg', alt: 'Sandal Rumah Nyaman', category: 'Umum' },
  { src: '/images/sandal1.svg', alt: 'Sandal Kulit Premium', category: 'Pria' },
  { src: '/images/sandal2.svg', alt: 'Sandal Jepit Modern', category: 'Wanita' },
];

/**
 * Pricing data for services (example).
 * @type {Array<Object>}
 */
export const PRICING_PLANS = [
  {
    name: 'Basic',
    price: 'Mulai dari Rp 75.000',
    features: [
      'Koleksi Standar',
      'Garansi 1 Bulan',
      'Pengiriman Reguler',
    ],
  },
  {
    name: 'Premium',
    price: 'Mulai dari Rp 150.000',
    features: [
      'Koleksi Eksklusif',
      'Garansi 3 Bulan',
      'Pengiriman Prioritas',
      'Diskon Member',
    ],
  },
  {
    name: 'Luxury',
    price: 'Mulai dari Rp 300.000',
    features: [
      'Koleksi Desainer',
      'Garansi 6 Bulan',
      'Pengiriman Kilat',
      'Layanan Kustomisasi',
      'Hadiah Spesial',
    ],
  },
];