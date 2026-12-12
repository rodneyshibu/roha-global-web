export const site = {
  name: 'Roha Global',
  tagline: 'Fragrance development & manufacturing',
  email: 'management@rohaglobal.com',
  description:
    'Roha Global is a fragrance development and manufacturing partner operating across strategy, creation and supply chain execution.',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/packaging/', label: 'Packaging' },
  { href: '/contact/', label: 'Contact' },
];

/**
 * Placeholder stock photography served from the Unsplash CDN.
 * Swap these for Roha's own photography when it is ready.
 */
export function unsplash(id: string, width = 800, quality = 70) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function unsplashSrcset(id: string, widths = [400, 800, 1200]) {
  return widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', ');
}
