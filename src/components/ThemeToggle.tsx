import { useSyncExternalStore } from 'react';
import { getTheme, setTheme, subscribeTheme } from '../lib/theme';

const OPTIONS = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => 'system');

  return (
    <fieldset className="fixed top-4 right-4 z-20 m-0 min-w-0 rounded-full border border-ink/15 bg-paper-deep p-1">
      <legend className="sr-only">Colour theme</legend>
      <div className="flex items-center gap-1">
        {OPTIONS.map(({ value, label }) => (
          <label key={value} className="cursor-pointer">
            <input
              type="radio"
              name="theme"
              value={value}
              checked={theme === value}
              onChange={() => setTheme(value)}
              className="peer sr-only"
            />
            <span className="flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs text-ink transition-colors peer-checked:bg-linkedin peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
