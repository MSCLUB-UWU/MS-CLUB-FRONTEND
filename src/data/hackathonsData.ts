import { HackathonItem } from '../types';

/**
 * Sample hackathons removed - hackathons are dynamically managed and loaded from MongoDB backend.
 * When the database is empty, public pages will display the 'Hackathons Added Soon' preview banner.
 */
export const HACKATHONS_DATA: HackathonItem[] = [];

export const FEATURED_HACKATHON: HackathonItem | null = null;
