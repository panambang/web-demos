// Unsplash CDN helpers for demos that hotlink photos (free under the Unsplash License).
// For a client build, swap the ids for the client's own photos.

/** Unsplash CDN url for a photo id, cropped to w×h and served as AVIF/WebP. */
export const photo = (id: string, w: number, h: number, q = 70) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`;

/** srcset for a photo at a fixed aspect ratio (h/w). */
export const srcset = (id: string, ratio: number, widths: number[]) =>
  widths.map((w) => `${photo(id, w, Math.round(w * ratio))} ${w}w`).join(', ');
