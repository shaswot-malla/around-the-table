import { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardContent } from '../components/Card';
import { StepIndicator } from '../components/StepIndicator';
import { TableGrid } from '../components/TableGrid';
import { timeSlots, getTableById } from '../data/tables';
import { saveReservation } from '../utils/storage';
import { generateRefId, formatDate } from '../utils/helpers';

const stepLabels = ['Date & Time', 'Party Size', 'Select Table', 'Details', 'Confirm'];

export const Reserve = () => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const canProceed = () => {
    switch (step) {
      case 1: return date && timeSlot;
      case 2: return partySize >= 1 && partySize <= 10;
      case 3: return selectedTable !== null;
      case 4: return guestName && guestPhone && guestEmail;
      default: return true;
    }
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      if (step === 3) setSelectedTable(null);
    }
  };

  const handleConfirm = () => {
    const table = getTableById(selectedTable!);
    const refId = generateRefId();
    const reservation = {
      id: crypto.randomUUID(),
      referenceId: refId,
      date,
      timeSlot,
      partySize,
      tableId: selectedTable!,
      tableCapacity: table!.capacity,
      guestName,
      guestPhone,
      guestEmail,
      notes,
      createdAt: new Date().toISOString(),
    };
    saveReservation(reservation);
    setReferenceId(refId);
    setIsComplete(true);
  };

  const selectedTimeLabel = timeSlots.find(t => t.id === timeSlot)?.label || '';
  const table = selectedTable ? getTableById(selectedTable) : null;

  if (isComplete) {
    return (
      <div className="min-h-screen py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-8 border-2 border-accent flex items-center justify-center">
            <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-4">Your Table Has Been Reserved</h1>
          <p className="text-muted text-lg mb-12">We look forward to seeing you at Purple Haze.</p>

          <Card>
            <CardContent className="text-left space-y-4">
              <div className="text-center pb-4 border-b border-border">
                <p className="text-sm text-muted mb-1">Reference ID</p>
                <p className="text-2xl font-mono font-bold text-accent">{referenceId}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted">Date</p>
                  <p className="text-foreground font-medium">{formatDate(date)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Time</p>
                  <p className="text-foreground font-medium">{selectedTimeLabel}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Party Size</p>
                  <p className="text-foreground font-medium">{partySize} guests</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Table</p>
                  <p className="text-foreground font-medium">Table {selectedTable} ({table?.capacity} seats)</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted">Guest</p>
                <p className="text-foreground font-medium">{guestName}</p>
                <p className="text-muted text-sm">{guestEmail}</p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <Button variant="secondary" onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Reserve a Table</h1>
          <p className="text-muted">Book your spot at Purple Haze</p>
        </div>

        <div className="mb-12">
          <StepIndicator currentStep={step} totalSteps={5} labels={stepLabels} />
        </div>

        <Card>
          <CardContent>
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Select Date & Time</h2>

                <Input
                  type="date"
                  label="Date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">Time Slot</label>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => setTimeSlot(slot.id)}
                        className={`py-3 px-4 text-sm font-medium border transition-colors duration-200 ${
                          timeSlot === slot.id
                            ? 'bg-accent border-accent text-background'
                            : 'bg-surface border-border text-foreground hover:border-accent'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Party Size</h2>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Number of Guests (1-10)
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setPartySize(Math.max(1, partySize - 1))}
                      className="w-12 h-12 border border-border text-foreground hover:border-accent transition-colors"
                      aria-label="Decrease party size"
                    >
                      -
                    </button>
                    <span className="text-3xl font-bold text-foreground w-16 text-center">
                      {partySize}
                    </span>
                    <button
                      onClick={() => setPartySize(Math.min(10, partySize + 1))}
                      className="w-12 h-12 border border-border text-foreground hover:border-accent transition-colors"
                      aria-label="Increase party size"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="text-sm text-muted">
                  Tables that cannot accommodate your party size will be disabled.
                </p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground mb-2">Select Your Table</h2>
                <p className="text-sm text-muted mb-6">
                  {formatDate(date)} at {selectedTimeLabel} • {partySize} guests
                </p>

                <TableGrid
                  selectedDate={date}
                  selectedTimeSlot={timeSlot}
                  partySize={partySize}
                  selectedTable={selectedTable}
                  onSelectTable={setSelectedTable}
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Guest Details</h2>

                <Input
                  type="text"
                  label="Full Name"
                  id="name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="John Doe"
                  required
                />

                <Input
                  type="tel"
                  label="Phone Number"
                  id="phone"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+977 98XXXXXXXX"
                  required
                />

                <Input
                  type="email"
                  label="Email Address"
                  id="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                />

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Any special requests or notes..."
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Confirm Your Reservation</h2>

                <div className="space-y-4 p-4 bg-surface-light border border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted">Date</p>
                      <p className="text-foreground font-medium">{formatDate(date)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted">Time</p>
                      <p className="text-foreground font-medium">{selectedTimeLabel}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted">Party Size</p>
                      <p className="text-foreground font-medium">{partySize} guests</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted">Table</p>
                      <p className="text-foreground font-medium">Table {selectedTable} ({table?.capacity} seats)</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted">Guest</p>
                    <p className="text-foreground font-medium">{guestName}</p>
                    <p className="text-muted text-sm">{guestPhone} • {guestEmail}</p>
                    {notes && <p className="text-muted text-sm mt-2">Notes: {notes}</p>}
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={step === 1}
              >
                Back
              </Button>

              {step < 5 ? (
                <Button onClick={handleNext} disabled={!canProceed()}>
                  Continue
                </Button>
              ) : (
                <Button onClick={handleConfirm}>
                  Confirm Reservation
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
