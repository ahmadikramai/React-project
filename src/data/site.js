export const siteInfo = {
  name: 'WOODORA',
  tagline: 'Furniture atelier',
  founded: 2012,
  phone: '+92 42 111 966 367',
  phoneHref: 'tel:+9242111966367',
  whatsapp: '+92 300 842 6610',
  whatsappHref: 'https://wa.me/923008426610',
  email: 'hello@woodora.pk',
  emailHref: 'mailto:hello@woodora.pk',
  address: '12-C, MM Alam Road, Gulberg III, Lahore, Pakistan',
  hours: 'Mon – Sat, 10:00 – 20:00',
  socials: [
    { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { name: 'Pinterest', href: 'https://pinterest.com', icon: 'pinterest' },
    { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop', hasMegaMenu: true },
  { label: 'Living Room', to: '/category/sofas' },
  { label: 'Bedroom', to: '/category/beds' },
  { label: 'Dining', to: '/category/dining-tables' },
  { label: 'Office', to: '/category/office' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const benefits = [
  {
    number: '01',
    icon: 'gem',
    title: 'Premium Quality Materials',
    description:
      'Solid hardwoods, full-grain leathers and performance fabrics — selected for how beautifully they age.',
  },
  {
    number: '02',
    icon: 'pen',
    title: 'Elegant & Timeless Designs',
    description:
      'Considered silhouettes that sit comfortably in any home, long after the season has passed.',
  },
  {
    number: '03',
    icon: 'truck',
    title: 'Reliable Delivery',
    description:
      'Careful, trackable nationwide delivery with white-glove assembly available in major cities.',
  },
  {
    number: '04',
    icon: 'heart',
    title: 'Customer Satisfaction',
    description:
      'A seven-day home trial and a team that genuinely cares long after the furniture has arrived.',
  },
]

export const showrooms = [
  {
    city: 'Lahore',
    label: 'Flagship Showroom',
    address: '12-C, MM Alam Road, Gulberg III, Lahore',
    phone: '+92 42 111 966 367',
    hours: 'Mon – Sat · 10:00 – 20:00',
    image: '/images/rooms/living.jpg',
    mapHref: 'https://maps.google.com/?q=MM+Alam+Road+Gulberg+III+Lahore',
  },
  {
    city: 'Karachi',
    label: 'Clifton Studio',
    address: 'Shop 4, Ocean Mall, Clifton Block 4, Karachi',
    phone: '+92 21 111 966 367',
    hours: 'Mon – Sun · 11:00 – 21:00',
    image: '/images/rooms/office.jpg',
    mapHref: 'https://maps.google.com/?q=Ocean+Mall+Clifton+Karachi',
  },
]

export const faqs = [
  {
    question: 'How long does delivery take?',
    answer:
      'In-stock pieces are delivered within 7–12 working days across Pakistan. Made-to-order pieces typically take 4–6 weeks. We will confirm your delivery window by phone and WhatsApp before dispatch.',
  },
  {
    question: 'Do you offer assembly and installation?',
    answer:
      'Yes. White-glove delivery and assembly is included on larger furniture in Lahore, Karachi and Islamabad. For other cities, our delivery partners will assemble the piece where possible and remove all packaging.',
  },
  {
    question: 'What is your returns policy?',
    answer:
      'We offer a seven-day home trial on stock pieces. If something is not right, contact us within seven days of delivery and we will arrange a collection. Made-to-order pieces are excluded unless faulty.',
  },
  {
    question: 'Can I choose a different fabric or wood finish?',
    answer:
      'Many of our pieces can be ordered in alternate fabrics or finishes. Call us at +92 42 111 966 367 or visit a showroom to see the full material library.',
  },
  {
    question: 'Do you deliver outside major cities?',
    answer:
      'Yes, we deliver nationwide. Delivery to smaller cities may take a little longer and could attract a nominal logistics charge, which we will always confirm before dispatch.',
  },
  {
    question: 'How should I care for solid wood furniture?',
    answer:
      'Dust with a soft, dry cloth and avoid direct sunlight. Use coasters for hot or wet items, and re-oil solid wood once a year with a natural furniture oil. Our care guide arrives with every piece.',
  },
]

export const footerLinks = {
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'Shop All', to: '/shop' },
    { label: 'Our Story', to: '/about' },
    { label: 'Wishlist', to: '/wishlist' },
    { label: 'Contact', to: '/contact' },
  ],
  shopLinks: [
    { label: 'Sofas & Couches', to: '/category/sofas' },
    { label: 'Beds', to: '/category/beds' },
    { label: 'Dining Tables', to: '/category/dining-tables' },
    { label: 'Chairs', to: '/category/chairs' },
    { label: 'Wardrobes', to: '/category/wardrobes' },
    { label: 'View all furniture', to: '/shop' },
  ],
  supportLinks: [
    { label: 'Delivery & Assembly', to: '/contact?topic=Delivery' },
    { label: 'Returns & Exchanges', to: '/contact?topic=Returns' },
    { label: 'Warranty & Care', to: '/contact?topic=Warranty' },
    { label: 'Track an Order', to: '/contact?topic=Order%20Tracking' },
    { label: 'Trade Enquiries', to: '/contact?topic=Trade%20Enquiry' },
  ],
}

export default siteInfo
