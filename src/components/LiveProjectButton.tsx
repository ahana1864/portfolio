type Props = { label?: string; href?: string };

export function LiveProjectButton({ label = 'Live Project', href }: Props) {
  const classes =
    'inline-block rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base';
  if (!href) {
    return (
      <span className={`${classes} cursor-default opacity-60`} title="Add a link in src/data/content.ts">
        {label}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {label}
    </a>
  );
}
