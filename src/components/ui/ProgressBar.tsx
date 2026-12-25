interface ProgressBarProps {
  value: number
  max: number
  label: string
}

export function ProgressBar({ value, max, label }: ProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="h-3 w-full overflow-hidden rounded-full bg-lavender-300"
    >
      <div
        className="h-full rounded-full bg-linear-to-r from-brand-light to-dot"
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  )
}
