import { EventItem } from '../types';

/**
 * Sample events removed - events are dynamically managed and loaded from MongoDB backend.
 * When the database is empty, public pages will display the 'Events Added Soon' preview banner.
 */
export const EVENTS_DATA: EventItem[] = [];

/**
 * Past events archive - dynamically loaded or empty by default.
 */
export const PAST_EVENTS: any[] = [];
