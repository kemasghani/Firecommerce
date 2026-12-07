/**
 * Swipe-file items: the first screen of each of our redesigns, once per device. Derived from
 * src/data/work.ts, so a new redesign shows up here with no extra data.
 */
import type { SwipeDevice } from './content';
import { swipeDevices } from './content';
import { work, type Work } from './work';

export interface SwipeItem {
  work: Work;
  device: SwipeDevice;
}

export const swipes: SwipeItem[] = work.flatMap((w) => swipeDevices.map((device) => ({ work: w, device })));

/** "LÜME Cinnamon Almond Granola, mobile product page". */
export const swipeTitle = (item: SwipeItem): string => `${item.work.brand} ${item.work.product}, ${item.device.toLowerCase()} product page`;
