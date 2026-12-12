export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}

export const btnBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-60";

export const btnPrimary = cn(
  btnBase,
  "border border-ink bg-primary text-primary-ink shadow-hard-sm hover:-translate-y-0.5 hover:shadow-hard active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
);

export const btnSecondary = cn(
  btnBase,
  "border border-line bg-surface text-ink hover:border-ink hover:bg-elevated",
);

export const btnGhost = cn(
  btnBase,
  "border border-transparent text-muted hover:bg-elevated hover:text-ink",
);

export const btnDanger = cn(
  btnBase,
  "border border-ink bg-danger text-danger-ink shadow-hard-sm hover:-translate-y-0.5 hover:shadow-hard active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
);

export const btnIcon =
  "inline-grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-ink hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export const inputClass =
  "h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary";

export const textareaClass =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary";

export const labelClass =
  "mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted";

export const cardClass = "rounded-2xl border border-line bg-surface";
