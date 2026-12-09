import { Marquee } from './components/Marquee';
import { SocialLinks } from './components/SocialLinks';
import { ThemeToggle } from './components/ThemeToggle';

function App() {
  return (
    <main className="relative min-h-dvh overflow-clip bg-paper">
      <Marquee />
      <ThemeToggle />
      <div className="relative z-10 flex min-h-dvh items-center justify-center px-6">
        {/* One card: blue name block over a tinted panel the same width, so the
            panel reads as part of the sticker rather than a patch. */}
        <div className="-rotate-1.5 shadow-[6px_6px_0_var(--color-shadow)] xs:shadow-[8px_8px_0_var(--color-shadow)]">
          <h1 className="bg-linkedin px-6 py-3 text-center font-display text-4xl leading-none font-black tracking-tight text-on-accent uppercase xs:px-8 xs:text-6xl sm:px-8 sm:text-[5.25rem] md:text-8xl lg:text-[7rem] xl:text-[7.75rem]">
            DORIS CHEN
          </h1>
          <div className="flex flex-col items-center gap-3 bg-paper-deep px-6 py-4 xs:px-8 sm:py-5">
            <p className="text-xs tracking-[0.28em] text-ink uppercase xs:text-sm">
              Frontend Engineer
            </p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
