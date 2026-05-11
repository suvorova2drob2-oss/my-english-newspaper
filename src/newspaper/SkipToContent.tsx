export function SkipToContent({
  label,
  href = '#np-main',
}: {
  label: string
  href?: string
}) {
  return (
    <a className="np-skip" href={href}>
      {label}
    </a>
  )
}