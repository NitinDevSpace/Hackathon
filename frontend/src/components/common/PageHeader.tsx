type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-normal text-white md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 md:text-base">{description}</p>
    </header>
  );
}
