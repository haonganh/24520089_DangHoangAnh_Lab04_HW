export const photos = [
  { id: 'forest', title: 'Forest', alt: 'Trees in a green forest', src: 'https://images.unsplash.com/photo-1448375240586-882707db888b' },
  { id: 'mountain', title: 'Mountain', alt: 'Mountain landscape beneath clouds', src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b' },
  { id: 'coast', title: 'Coast', alt: 'Ocean waves along a coastline', src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0' },
];

export function imageUrl(photo, width) {
  return `${photo.src}?auto=format&fit=crop&w=${width}&q=75`;
}
