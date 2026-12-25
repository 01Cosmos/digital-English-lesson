const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-2.5 text-base font-semibold transition disabled:cursor-not-allowed'

export const buttonStyles = {
  primary: `${base} bg-linear-to-b from-brand-light to-brand-dark text-white shadow-button hover:brightness-110 active:brightness-95 disabled:from-field disabled:to-field disabled:shadow-none disabled:hover:brightness-100`,
  secondary: `${base} border-2 border-brand bg-white text-brand-dark hover:bg-lavender-200`,
}

export type ButtonVariant = keyof typeof buttonStyles
