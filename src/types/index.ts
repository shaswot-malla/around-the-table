export interface Event {
  id: string;
  bandName: string;
  date: string;
  time: string;
  ticketPrice: number;
  description: string;
  image: string;
}

export interface Table {
  id: number;
  capacity: 2 | 4 | 6 | 8;
  row: number;
  col: number;
}

export interface TimeSlot {
  id: string;
  label: string;
  time: string;
}

export interface Reservation {
  id: string;
  referenceId: string;
  date: string;
  timeSlot: string;
  partySize: number;
  tableId: number;
  tableCapacity: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes: string;
  createdAt: string;
}

export interface TicketOrder {
  id: string;
  referenceId: string;
  eventId: string;
  bandName: string;
  eventDate: string;
  eventTime: string;
  quantity: number;
  totalPrice: number;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  createdAt: string;
}

export interface ReservedTable {
  tableId: number;
  date: string;
  timeSlot: string;
}
