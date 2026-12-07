/** How long a full-length screenshot takes to scroll top to bottom in ScrollScreen: longer pages take longer. */
export const scrollSeconds = (img: { width: number; height: number }): number =>
  Math.round(Math.min(32, Math.max(10, (img.height / img.width) * 1.5)));
