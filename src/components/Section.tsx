export function Section({ heading, intro, children }: { heading: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="wrap section">
      <header className="reveal mb-10 md:mb-14">
        <h2 className="heading">{heading}</h2>
        {intro && <p className="mt-4 max-w-xl text-lg text-soft">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
