import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { events } from '../data/events';
import { formatDate, formatTime, formatCurrency } from '../utils/helpers';

export const Events = () => {
  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Live Music
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Upcoming Events
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Experience the best of Nepali rock at Purple Haze. Get your tickets now.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <Card key={event.id} hover className="overflow-hidden">
              <div className="aspect-video relative">
                <img
                  src={event.image}
                  alt={event.bandName}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs text-muted bg-background/80 px-2 py-1">
                    Photo via Unsplash
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">
                      {event.bandName}
                    </h2>
                    <p className="text-muted text-sm">
                      {formatDate(event.date)} • {formatTime(event.time)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-accent font-semibold">
                      {formatCurrency(event.ticketPrice)}
                    </p>
                  </div>
                </div>

                <p className="text-muted text-sm mb-6 line-clamp-2">
                  {event.description}
                </p>

                <Link to={`/events/${event.id}`}>
                  <Button className="w-full">Get Tickets</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
