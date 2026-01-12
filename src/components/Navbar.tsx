import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/reserve', label: 'Reserve' },
  { path: '/events', label: 'Events' },
  { path: '/my-booking', label: 'My Booking' },
  { path: '/press', label: 'Press Kit' },
];

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-lg font-semibold text-foreground tracking-tight">
            Around The Table
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </nav>
  );
};

const MobileMenu = () => {
  const location = useLocation();

  return (
    <div className="relative group">
      <button
        className="p-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        aria-label="Open menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-border opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`block px-4 py-3 text-sm font-medium border-b border-border last:border-0 ${
              location.pathname === link.path
                ? 'text-accent bg-surface-light'
                : 'text-muted hover:text-foreground hover:bg-surface-light'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
};
