import type { Resource } from '../types';

/**
 * What changes from one iteration of the course to the next, in one place. A new
 * iteration edits this file, src/data/weekends.ts, and the title and the
 * description in index.html.
 */
export const COURSE = {
  /** Short and unique: part of the ids of the calendar's events and of the browser's storage keys. */
  id: 'bmai-fs27',
  /** Name of the calendar export. */
  short: 'BMAI Spring 2027',
  name: 'Building Machine Learning and AI Applications',
  semester: 'spring semester 2027',
  /** The GitHub organisation of this iteration's repositories. */
  org: 'eth-bmai-fs27',
} as const;

/**
 * Buttons under the title of the home page, for what concerns the whole course:
 * the intro and administration slides, the lecture recordings. Empty until they
 * exist.
 */
export const homeLinks: Resource[] = [];
