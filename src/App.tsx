import { Marquee } from './components/Marquee';

function App() {
  return (
    <main className="relative min-h-dvh overflow-clip bg-paper">
      <Marquee />
      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6">
        <h1 className="inline-block -rotate-2 bg-linkedin px-4 py-2 font-display text-3xl leading-none font-black uppercase tracking-tight text-paper shadow-[6px_6px_0_var(--color-linkedin-dark)] xs:px-6 xs:py-3 xs:text-5xl xs:shadow-[8px_8px_0_var(--color-linkedin-dark)] sm:text-7xl">
          DORIS CHEN
        </h1>
      </div>
    </main>
  );
}

export default App;
