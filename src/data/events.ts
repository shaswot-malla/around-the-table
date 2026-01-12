import { Event } from '../types';

export const events: Event[] = [
  {
    id: 'albatross-live',
    bandName: 'Albatross',
    date: '2024-02-15',
    time: '20:00',
    ticketPrice: 1500,
    description: 'Experience the legendary Albatross live at Purple Haze. Known for their powerful rock anthems and electrifying stage presence, Albatross has been a cornerstone of the Nepali rock scene since 1992. Get ready for a night of pure rock and roll energy.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
  },
  {
    id: '1974-ad-reunion',
    bandName: '1974 AD',
    date: '2024-02-22',
    time: '19:30',
    ticketPrice: 2000,
    description: 'The iconic 1974 AD returns to Purple Haze for an unforgettable evening. With decades of hits that defined Nepali rock music, this is a rare opportunity to witness legends perform their timeless classics in an intimate venue setting.',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80',
  },
  {
    id: 'shadows-nepal-night',
    bandName: 'The Shadows Nepal',
    date: '2024-03-01',
    time: '20:30',
    ticketPrice: 1200,
    description: 'The Shadows Nepal brings their unique blend of melodic rock to Purple Haze. Known for their soulful compositions and tight musicianship, this band delivers an experience that resonates deep with every rock enthusiast.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
  },
  {
    id: 'mukti-revival-acoustic',
    bandName: 'Mukti and Revival',
    date: '2024-03-08',
    time: '19:00',
    ticketPrice: 1800,
    description: 'Mukti and Revival presents a special acoustic session at Purple Haze. Experience their signature sound stripped down to its emotional core. An intimate evening of powerful vocals and masterful guitar work awaits.',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
  },
];

export const getFeaturedEvent = (): Event => {
  return events[0];
};

export const getEventById = (id: string): Event | undefined => {
  return events.find(event => event.id === id);
};
