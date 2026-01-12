import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card, CardContent, CardHeader } from '../components/Card';
import { copyToClipboard, downloadSvg } from '../utils/helpers';
import { clearAllData } from '../utils/storage';

const PrimaryWordmarkSVG = `<svg viewBox="0 0 280 40" xmlns="http://www.w3.org/2000/svg">
  <text x="0" y="30" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600" fill="#FAFAFA">Around The Table</text>
</svg>`;

const MonoWordmarkSVG = `<svg viewBox="0 0 280 40" xmlns="http://www.w3.org/2000/svg">
  <text x="0" y="30" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600" fill="#0A0A0A">Around The Table</text>
</svg>`;

const AppIconSVG = `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <rect width="80" height="80" fill="#0A0A0A"/>
  <rect x="4" y="4" width="72" height="72" fill="none" stroke="#D97706" stroke-width="2"/>
  <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="700" fill="#D97706">ATT</text>
</svg>`;

const colorPalette = [
  { name: 'Background', token: '--bg', hex: '#0A0A0A', textColor: 'text-foreground' },
  { name: 'Foreground', token: '--fg', hex: '#FAFAFA', textColor: 'text-background' },
  { name: 'Accent', token: '--accent', hex: '#D97706', textColor: 'text-background' },
  { name: 'Muted', token: '--muted', hex: '#71717A', textColor: 'text-foreground' },
  { name: 'Border', token: '--border', hex: '#27272A', textColor: 'text-foreground' },
];

const cssTokens = `--bg: #0A0A0A;
--fg: #FAFAFA;
--accent: #D97706;
--muted: #71717A;
--border: #27272A;
--surface: #141414;`;

const typographyStyles = [
  { name: 'Display', size: '72px', weight: '700', sample: 'Around The Table' },
  { name: 'Heading 1', size: '48px', weight: '700', sample: 'Reserve a Table' },
  { name: 'Heading 2', size: '32px', weight: '600', sample: 'Upcoming Events' },
  { name: 'Heading 3', size: '24px', weight: '600', sample: 'Your Details' },
  { name: 'Body', size: '16px', weight: '400', sample: 'Experience the best of Nepali rock at Purple Haze.' },
  { name: 'Small', size: '14px', weight: '400', sample: 'Photo via Unsplash' },
];

const productHighlights = [
  {
    title: 'Table Selection Layout',
    description: 'Interactive 5x5 grid floor plan with capacity indicators, availability states, and accessible selection.',
  },
  {
    title: 'Reservation Confirmation',
    description: 'Clean confirmation screen with reference ID, booking details, and guest information summary.',
  },
  {
    title: 'Events Listing',
    description: 'Card-based event gallery with band imagery, pricing, and quick access to ticket purchase.',
  },
  {
    title: 'Ticket Checkout + QR',
    description: 'Streamlined ticket flow with quantity selection, buyer details, and QR-style confirmation display.',
  },
];

export const Press = () => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (text: string, itemId: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedItem(itemId);
      setTimeout(() => setCopiedItem(null), 2000);
    }
  };

  const handleDownload = (svg: string, filename: string) => {
    downloadSvg(svg, filename);
  };

  const handleReset = () => {
    if (window.confirm('Reset all demo data?')) {
      clearAllData();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* A) Quick Overview */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <p className="text-accent uppercase tracking-[0.2em] text-sm font-medium mb-4">
              Media Resources
            </p>
            <h1 className="text-5xl font-bold text-foreground mb-6">Press Kit</h1>
            <p className="text-muted text-lg max-w-3xl mx-auto">
              Around The Table is a modern table reservation and event ticketing platform built for Purple Haze,
              Kathmandu's premier rock venue. The application showcases a premium, minimal interface designed
              for seamless booking experiences across desktop and mobile devices.
            </p>
          </div>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-foreground">Key Facts</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-muted mb-1">Venue</p>
                  <p className="text-foreground font-medium">Purple Haze (Kathmandu)</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Product</p>
                  <p className="text-foreground font-medium">Table Reservation + Event Tickets</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Tables</p>
                  <p className="text-foreground font-medium">25</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Platform</p>
                  <p className="text-foreground font-medium">Web App</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Frontend</p>
                  <p className="text-foreground font-medium">React (Vite)</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Design</p>
                  <p className="text-foreground font-medium">Minimal black/white with amber accent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* B) Brand Assets */}
        <section className="mb-24">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Brand Assets</h2>
            <p className="text-muted">Logos and wordmarks for media use.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Primary Wordmark */}
            <Card>
              <CardContent>
                <p className="text-sm text-muted mb-4">Primary Wordmark</p>
                <div className="bg-background border border-border p-6 mb-4 flex items-center justify-center min-h-[80px]">
                  <svg viewBox="0 0 280 40" className="w-full max-w-[240px] h-auto">
                    <text x="0" y="30" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="600" fill="#FAFAFA">Around The Table</text>
                  </svg>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(PrimaryWordmarkSVG, 'primary')}
                    className="flex-1"
                  >
                    {copiedItem === 'primary' ? 'Copied!' : 'Copy SVG'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownload(PrimaryWordmarkSVG, 'att-wordmark-primary.svg')}
                  >
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Monochrome Wordmark */}
            <Card>
              <CardContent>
                <p className="text-sm text-muted mb-4">Monochrome Wordmark</p>
                <div className="bg-foreground border border-border p-6 mb-4 flex items-center justify-center min-h-[80px]">
                  <svg viewBox="0 0 280 40" className="w-full max-w-[240px] h-auto">
                    <text x="0" y="30" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="600" fill="#0A0A0A">Around The Table</text>
                  </svg>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(MonoWordmarkSVG, 'mono')}
                    className="flex-1"
                  >
                    {copiedItem === 'mono' ? 'Copied!' : 'Copy SVG'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownload(MonoWordmarkSVG, 'att-wordmark-mono.svg')}
                  >
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* App Icon */}
            <Card>
              <CardContent>
                <p className="text-sm text-muted mb-4">App Icon</p>
                <div className="bg-surface border border-border p-6 mb-4 flex items-center justify-center min-h-[80px]">
                  <svg viewBox="0 0 80 80" className="w-16 h-16">
                    <rect width="80" height="80" fill="#0A0A0A"/>
                    <rect x="4" y="4" width="72" height="72" fill="none" stroke="#D97706" strokeWidth="2"/>
                    <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="700" fill="#D97706">ATT</text>
                  </svg>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(AppIconSVG, 'icon')}
                    className="flex-1"
                  >
                    {copiedItem === 'icon' ? 'Copied!' : 'Copy SVG'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownload(AppIconSVG, 'att-icon.svg')}
                  >
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent>
              <h3 className="text-lg font-semibold text-foreground mb-4">Usage Guidelines</h3>
              <ul className="space-y-2 text-muted text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Maintain minimum padding of 24px around the logo on all sides.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Use the monochrome version on light backgrounds or when color is not available.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Primary wordmark works best on dark backgrounds (#0A0A0A or similar).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Do not stretch, rotate, or add effects to the logo.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* C) Color Palette */}
        <section className="mb-24">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Color Palette</h2>
            <p className="text-muted">Core colors used throughout the application.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {colorPalette.map((color) => (
              <button
                key={color.token}
                onClick={() => handleCopy(color.hex, color.token)}
                className="group relative"
                aria-label={`Copy ${color.hex}`}
              >
                <div
                  className="aspect-square border border-border flex items-end p-3 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className={`text-left ${color.textColor}`}>
                    <p className="text-xs font-medium">{color.name}</p>
                    <p className="text-xs opacity-75 font-mono">{color.hex}</p>
                  </div>
                </div>
                {copiedItem === color.token && (
                  <div className="absolute inset-0 bg-accent/90 flex items-center justify-center">
                    <span className="text-background text-sm font-medium">Copied!</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          <Card>
            <CardContent>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">CSS Tokens</h3>
                  <pre className="text-sm text-muted font-mono bg-surface-light p-4 border border-border overflow-x-auto">
                    {cssTokens}
                  </pre>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopy(cssTokens, 'tokens')}
                >
                  {copiedItem === 'tokens' ? 'Copied!' : 'Copy Tokens'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* D) Typography */}
        <section className="mb-24">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Typography</h2>
            <p className="text-muted">Inter is the primary typeface, loaded via Google Fonts.</p>
          </div>

          <Card>
            <CardContent className="space-y-0">
              {typographyStyles.map((style, index) => (
                <div
                  key={style.name}
                  className={`py-6 ${index !== typographyStyles.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-sm text-muted w-24">{style.name}</span>
                    <span className="text-xs text-muted font-mono">{style.size} / {style.weight}</span>
                  </div>
                  <p
                    className="text-foreground truncate"
                    style={{ fontSize: style.size, fontWeight: parseInt(style.weight) }}
                  >
                    {style.sample}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* E) Product Highlights */}
        <section className="mb-24">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Product Screens</h2>
            <p className="text-muted">Key interface highlights from the application.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {productHighlights.map((item) => (
              <Card key={item.title}>
                <CardContent>
                  <div className="aspect-video bg-surface-light border border-border mb-4 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-12 h-12 mx-auto mb-3 border border-border flex items-center justify-center">
                        <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-xs text-muted">Screenshot Placeholder</p>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* F) Attribution */}
        <section className="mb-24">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Attribution</h2>
            <p className="text-muted">Credits and licensing information.</p>
          </div>

          <Card>
            <CardContent>
              <ul className="space-y-3 text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Event imagery sourced from <span className="text-foreground">Unsplash</span> (royalty-free).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Typography: <span className="text-foreground">Inter</span> by Rasmus Andersson (Google Fonts, OFL license).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Icons: Custom SVG, MIT-compatible usage.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* G) CTA Row */}
        <section className="border-t border-border pt-12">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/">
              <Button size="lg">Go to Home</Button>
            </Link>
            <Link to="/reserve">
              <Button variant="outline" size="lg">Reserve a Table</Button>
            </Link>
            <Link to="/events">
              <Button variant="outline" size="lg">Browse Events</Button>
            </Link>
            <Button variant="ghost" size="lg" onClick={handleReset}>
              Reset Demo Data
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};
