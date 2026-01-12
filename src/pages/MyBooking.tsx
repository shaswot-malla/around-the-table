import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardContent } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { QRPlaceholder } from '../components/QRPlaceholder';
import {
  findReservationByRef,
  findReservationsByEmail,
  findTicketsByRef,
  findTicketsByEmail,
} from '../utils/storage';
import { formatDate, formatTime, formatCurrency } from '../utils/helpers';
import { Reservation, TicketOrder } from '../types';
import { timeSlots } from '../data/tables';

export const MyBooking = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [tickets, setTickets] = useState<TicketOrder[]>([]);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim();
    const isEmail = query.includes('@');

    let foundReservations: Reservation[] = [];
    let foundTickets: TicketOrder[] = [];

    if (isEmail) {
      foundReservations = findReservationsByEmail(query);
      foundTickets = findTicketsByEmail(query);
    } else {
      const reservation = findReservationByRef(query);
      const ticket = findTicketsByRef(query);
      if (reservation) foundReservations = [reservation];
      if (ticket) foundTickets = [ticket];
    }

    setReservations(foundReservations);
    setTickets(foundTickets);
    setHasSearched(true);
  };

  const getTimeLabel = (slotId: string) => {
    return timeSlots.find(t => t.id === slotId)?.label || slotId;
  };

  const hasResults = reservations.length > 0 || tickets.length > 0;

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">My Bookings</h1>
          <p className="text-muted">Find your reservations and ticket orders</p>
        </div>

        <Card className="mb-12">
          <CardContent>
            <div className="flex gap-4">
              <Input
                type="text"
                placeholder="Enter reference ID or email address"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1"
                aria-label="Search by reference ID or email"
              />
              <Button onClick={handleSearch}>Search</Button>
            </div>
          </CardContent>
        </Card>

        {!hasSearched && (
          <EmptyState
            icon={
              <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
            title="Search for your bookings"
            description="Enter your reference ID (e.g., ATT-ABC123) or the email address used during booking."
          />
        )}

        {hasSearched && !hasResults && (
          <EmptyState
            icon={
              <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            title="No bookings found"
            description="We couldn't find any reservations or tickets matching your search. Please check your reference ID or email and try again."
            action={
              <div className="flex gap-4">
                <Link to="/reserve">
                  <Button variant="outline">Make a Reservation</Button>
                </Link>
                <Link to="/events">
                  <Button>Browse Events</Button>
                </Link>
              </div>
            }
          />
        )}

        {hasSearched && hasResults && (
          <div className="space-y-8">
            {reservations.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Table Reservations</h2>
                <div className="space-y-4">
                  {reservations.map((res) => (
                    <Card key={res.id}>
                      <CardContent>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="text-sm text-muted">Reference ID</p>
                            <p className="text-lg font-mono font-bold text-accent">{res.referenceId}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted">Table</p>
                            <p className="text-lg font-semibold text-foreground">#{res.tableId}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-border">
                          <div>
                            <p className="text-sm text-muted">Date</p>
                            <p className="text-foreground font-medium">{formatDate(res.date)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">Time</p>
                            <p className="text-foreground font-medium">{getTimeLabel(res.timeSlot)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">Party Size</p>
                            <p className="text-foreground font-medium">{res.partySize} guests</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">Guest</p>
                            <p className="text-foreground font-medium">{res.guestName}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {tickets.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Event Tickets</h2>
                <div className="space-y-4">
                  {tickets.map((ticket) => (
                    <Card key={ticket.id}>
                      <CardContent>
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="flex-shrink-0">
                            <QRPlaceholder referenceId={ticket.referenceId} />
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <p className="text-sm text-muted">Reference ID</p>
                                <p className="text-lg font-mono font-bold text-accent">{ticket.referenceId}</p>
                              </div>
                            </div>

                            <h3 className="text-xl font-bold text-foreground mb-2">{ticket.bandName}</h3>

                            <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
                              <div>
                                <p className="text-sm text-muted">Date</p>
                                <p className="text-foreground font-medium">{formatDate(ticket.eventDate)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted">Time</p>
                                <p className="text-foreground font-medium">{formatTime(ticket.eventTime)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted">Tickets</p>
                                <p className="text-foreground font-medium">{ticket.quantity}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted">Total</p>
                                <p className="text-foreground font-medium">{formatCurrency(ticket.totalPrice)}</p>
                              </div>
                            </div>

                            <div className="pt-4 border-t border-border">
                              <p className="text-sm text-muted">Ticket Holder</p>
                              <p className="text-foreground font-medium">{ticket.buyerName}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
