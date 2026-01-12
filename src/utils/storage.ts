import { Reservation, TicketOrder } from '../types';

const RESERVATIONS_KEY = 'att_reservations';
const TICKETS_KEY = 'att_tickets';

export const getReservations = (): Reservation[] => {
  const data = localStorage.getItem(RESERVATIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveReservation = (reservation: Reservation): void => {
  const reservations = getReservations();
  reservations.push(reservation);
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
};

export const getTicketOrders = (): TicketOrder[] => {
  const data = localStorage.getItem(TICKETS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTicketOrder = (order: TicketOrder): void => {
  const orders = getTicketOrders();
  orders.push(order);
  localStorage.setItem(TICKETS_KEY, JSON.stringify(orders));
};

export const findReservationByRef = (refId: string): Reservation | undefined => {
  return getReservations().find(r => r.referenceId.toLowerCase() === refId.toLowerCase());
};

export const findReservationsByEmail = (email: string): Reservation[] => {
  return getReservations().filter(r => r.guestEmail.toLowerCase() === email.toLowerCase());
};

export const findTicketsByRef = (refId: string): TicketOrder | undefined => {
  return getTicketOrders().find(t => t.referenceId.toLowerCase() === refId.toLowerCase());
};

export const findTicketsByEmail = (email: string): TicketOrder[] => {
  return getTicketOrders().filter(t => t.buyerEmail.toLowerCase() === email.toLowerCase());
};

export const clearAllData = (): void => {
  localStorage.removeItem(RESERVATIONS_KEY);
  localStorage.removeItem(TICKETS_KEY);
};
