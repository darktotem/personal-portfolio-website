export const profile = {
  brand: 'Victor Kingara',
  // The two big lines in the hero. Swap the second for your surname if you like.
  nameLines: ['Victor Kingara', 'Developer'],
  role: 'Fullstack Developer',
  location: 'Nairobi, Kenya',
  intro:
    "I'm a fullstack developer in Nairobi, building creative, secure and scalable web applications for businesses and individuals.",
  heroImage: '/hero.jpeg', // e.g. '/hero.png' (a cut-out PNG looks best)
  aboutImage: '/about.jpeg', // e.g. '/about.jpg'
  formspreeId: 'mwlbznzz',
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

const phone = import.meta.env.VITE_WHATSAPP_PHONE ?? '';
export const whatsappHref = phone
  ? buildWhatsAppUrl(phone, 'Hello Victor, I would like to discuss a project with you.')
  : '';