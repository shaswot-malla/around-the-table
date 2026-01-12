import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { getFeaturedEvent } from '../data/events';
import { formatDate, formatTime, formatCurrency } from '../utils/helpers';

export const Home = () => {
  const featured = getFeaturedEvent();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-surface opacity-90" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-6">
            Purple Haze, Kathmandu
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight mb-8">
            Around The Table
          </h1>

          <p className="text-xl text-muted max-w-2xl mx-auto mb-12">
            Reserve your spot at Kathmandu's premier rock venue. Live music, great vibes, unforgettable nights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/reserve">
              <Button size="lg">Reserve a Table</Button>
            </Link>
            <Link to="/events">
              <Button variant="outline" size="lg">Browse Events</Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-accent to-transparent" />
        </div>
      </section>

      {/* Featured Event Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent uppercase tracking-[0.2em] text-sm font-medium mb-4">
              Coming Up
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Tonight at Purple Haze
            </h2>
          </div>

          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="aspect-video md:aspect-auto relative">
                <img
                  src={featured.image}
                  alt={featured.bandName}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs text-muted bg-background/80 px-2 py-1">
                    Photo via Unsplash
                  </span>
                </div>
              </div>

              <CardContent className="flex flex-col justify-center py-12">
                <p className="text-accent uppercase tracking-wider text-sm font-medium mb-2">
                  Featured Event
                </p>
                <h3 className="text-3xl font-bold text-foreground mb-4">
                  {featured.bandName}
                </h3>
                <p className="text-muted mb-6 line-clamp-3">
                  {featured.description}
                </p>

                <div className="space-y-2 mb-8">
                  <p className="text-foreground">
                    <span className="text-muted">Date:</span> {formatDate(featured.date)}
                  </p>
                  <p className="text-foreground">
                    <span className="text-muted">Time:</span> {formatTime(featured.time)}
                  </p>
                  <p className="text-foreground">
                    <span className="text-muted">Tickets:</span> {formatCurrency(featured.ticketPrice)}
                  </p>
                </div>

                <Link to={`/events/${featured.id}`}>
                  <Button>Get Tickets</Button>
                </Link>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-accent flex items-center justify-center">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">25 Tables</h3>
              <p className="text-muted">From intimate 2-seaters to groups of 8</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-accent flex items-center justify-center">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Live Music</h3>
              <p className="text-muted">Nepal's finest rock acts every week</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-accent flex items-center justify-center">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Open Late</h3>
              <p className="text-muted">5 PM to midnight, every day</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
