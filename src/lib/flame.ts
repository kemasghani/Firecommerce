/**
 * The flame character's drawing (32×36 viewBox), shared by the header logo, the blog's author mark and the share
 * images. Its colours are brand art, not interface tokens: they are also drawn by sharp into PNGs, where CSS
 * variables do not exist, so they live here once instead of in global.css.
 */
export const flame = {
  viewBox: '0 0 32 36',
  tip: 'M16.4 1.2C15 4.6 15.3 8 17.4 10.8 15 10.2 12.4 11 11 12.6 12 8 13.6 4.4 16.4 1.2Z',
  body: 'M17.2 8.4C20.6 11 26.6 14.2 27.6 20.8 28.6 27.6 23.6 33.6 16 33.6S3.4 27.6 4.4 20.8C5 16.6 7.6 13.8 10 12.2 9.9 14.2 10.6 15.6 11.8 16.2 12 12.6 14.2 9.8 17.2 8.4Z',
  /** Gradient stops, bottom to top. */
  fire: ['#b9572a', '#e07b42', '#f6a867'],
  face: '#ffe3bd',
  eye: '#2c2d36',
} as const;
