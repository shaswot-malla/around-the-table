import { Table, TimeSlot, ReservedTable } from '../types';

export const tables: Table[] = [
  { id: 1, capacity: 2, row: 0, col: 0 },
  { id: 2, capacity: 2, row: 0, col: 1 },
  { id: 3, capacity: 4, row: 0, col: 2 },
  { id: 4, capacity: 2, row: 0, col: 3 },
  { id: 5, capacity: 2, row: 0, col: 4 },
  { id: 6, capacity: 4, row: 1, col: 0 },
  { id: 7, capacity: 4, row: 1, col: 1 },
  { id: 8, capacity: 6, row: 1, col: 2 },
  { id: 9, capacity: 4, row: 1, col: 3 },
  { id: 10, capacity: 4, row: 1, col: 4 },
  { id: 11, capacity: 2, row: 2, col: 0 },
  { id: 12, capacity: 6, row: 2, col: 1 },
  { id: 13, capacity: 8, row: 2, col: 2 },
  { id: 14, capacity: 6, row: 2, col: 3 },
  { id: 15, capacity: 2, row: 2, col: 4 },
  { id: 16, capacity: 4, row: 3, col: 0 },
  { id: 17, capacity: 4, row: 3, col: 1 },
  { id: 18, capacity: 6, row: 3, col: 2 },
  { id: 19, capacity: 4, row: 3, col: 3 },
  { id: 20, capacity: 4, row: 3, col: 4 },
  { id: 21, capacity: 6, row: 4, col: 0 },
  { id: 22, capacity: 8, row: 4, col: 1 },
  { id: 23, capacity: 8, row: 4, col: 2 },
  { id: 24, capacity: 8, row: 4, col: 3 },
  { id: 25, capacity: 6, row: 4, col: 4 },
];

export const timeSlots: TimeSlot[] = [
  { id: 'slot-1', label: '5:00 PM', time: '17:00' },
  { id: 'slot-2', label: '6:00 PM', time: '18:00' },
  { id: 'slot-3', label: '7:00 PM', time: '19:00' },
  { id: 'slot-4', label: '8:00 PM', time: '20:00' },
  { id: 'slot-5', label: '9:00 PM', time: '21:00' },
  { id: 'slot-6', label: '10:00 PM', time: '22:00' },
];

export const mockReservedTables: ReservedTable[] = [
  { tableId: 3, date: '2024-02-15', timeSlot: 'slot-1' },
  { tableId: 7, date: '2024-02-15', timeSlot: 'slot-1' },
  { tableId: 13, date: '2024-02-15', timeSlot: 'slot-2' },
  { tableId: 8, date: '2024-02-15', timeSlot: 'slot-3' },
  { tableId: 22, date: '2024-02-16', timeSlot: 'slot-1' },
  { tableId: 5, date: '2024-02-16', timeSlot: 'slot-2' },
  { tableId: 18, date: '2024-02-17', timeSlot: 'slot-4' },
];

export const getTableById = (id: number): Table | undefined => {
  return tables.find(table => table.id === id);
};
