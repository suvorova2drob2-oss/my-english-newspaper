type Props = {
  note: string
}

export function IssueFooter({ note }: Props) {
  return (
    <footer className="np-footer">
      <p lang="ru">{note}</p>
    </footer>
  )
}
