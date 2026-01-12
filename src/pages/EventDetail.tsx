import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardContent } from '../components/Card';
import { QRPlaceholder } from '../components/QRPlaceholder';
import { getEventById } from '../data/events';
import { saveTicketOrder } from '../utils/storage';
import { generateRefId, formatDate, formatTime, formatCurrency } from '../utils/helpers';

export const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const event = getEventById(id || '');

  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  if (!event) {
    return (
      <div className="min-h-screen py-24 px-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Event Not Found</h1>
          <Link to="/events">
            <Button variant="secondary">Back to Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = event.ticketPrice * quantity;

  const handlePurchase = () => {
    const refId = generateRefId();
    const order = {
      id: crypto.randomUUID(),
      referenceId: refId,
      eventId: event.id,
      bandName: event.bandName,
      eventDate: event.date,
      eventTime: event.time,
      quantity,
      totalPrice,
      buyerName,
      buyerEmail,
      buyerPhone,
      createdAt: new Date().toISOString(),
    };
    saveTicketOrder(order);
    setReferenceId(refId);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-8 border-2 border-accent flex items-center justify-center">
            <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-4">Tickets Confirmed!</h1>
          <p className="text-muted text-lg mb-12">Show this QR code at the entrance.</p>

          <Card>
            <CardContent className="space-y-6">
              <div className="pb-6 border-b border-border">
                <QRPlaceholder referenceId={referenceId} />
              </div>

              <div className="text-center">
                <p className="text-sm text-muted mb-1">Reference ID</p>
                <p className="text-2xl font-mono font-bold text-accent">{referenceId}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-muted">Event</p>
                  <p className="text-foreground font-medium">{event.bandName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Tickets</p>
                  <p className="text-foreground font-medium">{quantity} × {formatCurrency(event.ticketPrice)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Date</p>
                  <p className="text-foreground font-medium">{formatDate(event.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Time</p>
                  <p className="text-foreground font-medium">{formatTime(event.time)}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border text-left">
                <p className="text-sm text-muted">Ticket Holder</p>
                <p className="text-foreground font-medium">{buyerName}</p>
                <p className="text-muted text-sm">{buyerEmail}</p>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-foreground">Total Paid</span>
                  <span className="text-accent">{formatCurrency(totalPrice)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex justify-center gap-4">
            <Link to="/events">
              <Button variant="secondary">Browse More Events</Button>
            </Link>
            <Link to="/">
              <Button variant="ghost">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/events" className="inline-flex items-center text-muted hover:text-foreground mb-8 transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Events
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-video relative mb-4">
              <img
                src={event.image}
                alt={event.bandName}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-muted">Photo via Unsplash</span>
          </div>

          <div>
            <p className="text-accent uppercase tracking-wider text-sm font-medium mb-2">
              Live at Purple Haze
            </p>
            <h1 className="text-4xl font-bold text-foreground mb-4">{event.bandName}</h1>

            <div className="flex items-center gap-6 mb-6 text-muted">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{formatTime(event.time)}</span>
              </div>
            </div>

            <p className="text-muted mb-8 leading-relaxed">{event.description}</p>

            {!showCheckout ? (
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-muted">Price per ticket</p>
                      <p className="text-2xl font-bold text-foreground">{formatCurrency(event.ticketPrice)}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 border border-border text-foreground hover:border-accent transition-colors"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold text-foreground w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        className="w-10 h-10 border border-border text-foreground hover:border-accent transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-t border-border mb-6">
                    <span className="text-foreground font-medium">Total</span>
                    <span className="text-2xl font-bold text-accent">{formatCurrency(totalPrice)}</span>
                  </div>

                  <Button className="w-full" size="lg" onClick={() => setShowCheckout(true)}>
                    Continue to Checkout
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent>
                  <h2 className="text-xl font-semibold text-foreground mb-6">Your Details</h2>

                  <div className="space-y-4 mb-6">
                    <Input
                      type="text"
                      label="Full Name"
                      id="name"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="John Doe"
                      required
                    />

                    <Input
                      type="email"
                      label="Email Address"
                      id="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="john@example.com"
                      required
                    />

                    <Input
                      type="tel"
                      label="Phone Number"
                      id="phone"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="+977 98XXXXXXXX"
                      required
                    />
                  </div>

                  <div className="py-4 border-t border-border mb-6">
                    <div className="flex justify-between text-sm text-muted mb-2">
                      <span>{quantity} × {event.bandName}</span>
                      <span>{formatCurrency(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-foreground">Total</span>
                      <span className="text-accent">{formatCurrency(totalPrice)}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="secondary" onClick={() => setShowCheckout(false)}>
                      Back
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handlePurchase}
                      disabled={!buyerName || !buyerEmail || !buyerPhone}
                    >
                      Complete Purchase
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
