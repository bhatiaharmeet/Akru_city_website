export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <section className="bg-green text-ivory px-6 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-none font-medium text-ivory md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-sage">{lede}</p>
      </div>
    </section>
  );
}
