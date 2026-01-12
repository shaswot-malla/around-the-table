import { clearAllData } from '../utils/storage';
import { Button } from './Button';

export const Footer = () => {
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all demo data? This will clear all reservations and ticket orders.')) {
      clearAllData();
      window.location.reload();
    }
  };

  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-foreground">Around The Table</p>
            <p className="text-sm text-muted mt-1">Purple Haze, Kathmandu</p>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Reset Demo Data
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted">
            Portfolio project. No real transactions.
          </p>
        </div>
      </div>
    </footer>
  );
};
