export type Theme = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const CHANGE_EVENT = 'themechange';

const CANVAS = { light: '#f4f2ee', dark: '#14181b' } as const;

/** Stored preference. Absence means "follow the OS". */
export function getTheme(): Theme {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}

export function resolveTheme(theme: Theme = getTheme()): 'light' | 'dark' {
  if (theme !== 'system') return theme;
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/** Sync the document with the stored preference. Idempotent. */
export function applyTheme(): void {
  const dark = resolveTheme() === 'dark';
  const root = document.documentElement;

  root.classList.toggle('dark', dark);
  // Inline background keeps the canvas correct before CSS resolves (dev),
  // matching the boot script in index.html.
  root.style.backgroundColor = dark ? CANVAS.dark : CANVAS.light;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? CANVAS.dark : CANVAS.light);
}

export function setTheme(theme: Theme): void {
  try {
    if (theme === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode / blocked storage: keep the in-memory choice for this page.
  }

  applyTheme();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeTheme(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY);

  const onMediaChange = () => {
    // Only follow the OS while the preference is "system".
    if (getTheme() !== 'system') return;
    applyTheme();
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    applyTheme();
    onChange();
  };

  media.addEventListener('change', onMediaChange);
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => {
    media.removeEventListener('change', onMediaChange);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
