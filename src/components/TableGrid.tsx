import { tables, mockReservedTables } from '../data/tables';
import { getReservations } from '../utils/storage';
import { Table } from '../types';

interface TableGridProps {
  selectedDate: string;
  selectedTimeSlot: string;
  partySize: number;
  selectedTable: number | null;
  onSelectTable: (tableId: number) => void;
}

export const TableGrid = ({
  selectedDate,
  selectedTimeSlot,
  partySize,
  selectedTable,
  onSelectTable,
}: TableGridProps) => {
  const reservations = getReservations();

  const isTableReserved = (tableId: number): boolean => {
    const mockReserved = mockReservedTables.some(
      (r) => r.tableId === tableId && r.date === selectedDate && r.timeSlot === selectedTimeSlot
    );
    const userReserved = reservations.some(
      (r) => r.tableId === tableId && r.date === selectedDate && r.timeSlot === selectedTimeSlot
    );
    return mockReserved || userReserved;
  };

  const isTableTooSmall = (table: Table): boolean => {
    return table.capacity < partySize;
  };

  const getTableStatus = (table: Table) => {
    if (isTableReserved(table.id)) return 'reserved';
    if (isTableTooSmall(table)) return 'too-small';
    if (selectedTable === table.id) return 'selected';
    return 'available';
  };

  const getTableStyles = (status: string) => {
    switch (status) {
      case 'reserved':
        return 'bg-surface-light border-border text-muted cursor-not-allowed opacity-50';
      case 'too-small':
        return 'bg-surface border-border text-muted cursor-not-allowed';
      case 'selected':
        return 'bg-accent border-accent text-background cursor-pointer';
      default:
        return 'bg-surface border-border text-foreground cursor-pointer hover:border-accent hover:bg-surface-light';
    }
  };

  const rows = [0, 1, 2, 3, 4];

  return (
    <div className="w-full">
      <div className="mb-6 p-4 bg-surface-light border border-border text-center">
        <span className="text-sm text-muted uppercase tracking-wider">Stage</span>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row} className="flex justify-center gap-3">
            {tables
              .filter((t) => t.row === row)
              .map((table) => {
                const status = getTableStatus(table);
                const isDisabled = status === 'reserved' || status === 'too-small';

                return (
                  <button
                    key={table.id}
                    onClick={() => !isDisabled && onSelectTable(table.id)}
                    disabled={isDisabled}
                    className={`relative w-16 h-16 border-2 flex flex-col items-center justify-center transition-all duration-200 ${getTableStyles(status)}`}
                    aria-label={`Table ${table.id}, capacity ${table.capacity}, ${status}`}
                    title={
                      status === 'reserved'
                        ? 'Reserved'
                        : status === 'too-small'
                        ? `Too small for ${partySize} guests (max ${table.capacity})`
                        : `Table ${table.id} - Seats ${table.capacity}`
                    }
                  >
                    <span className="text-sm font-semibold">{table.id}</span>
                    <span className="text-xs opacity-75">{table.capacity}p</span>
                  </button>
                );
              })}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-surface border-2 border-border" />
          <span className="text-muted">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-accent border-2 border-accent" />
          <span className="text-muted">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-surface-light border-2 border-border opacity-50" />
          <span className="text-muted">Reserved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-surface border-2 border-border" />
          <span className="text-muted">Too Small</span>
        </div>
      </div>
    </div>
  );
};
