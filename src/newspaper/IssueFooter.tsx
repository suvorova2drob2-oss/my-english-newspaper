/** Путь к файлу активного выпуска — подсказка в подвале (можно переопределить). */
export const DEFAULT_ISSUE_FILE_HINT = 'src/content/index.ts → veniceBiennaleDemo.ts'

type Props = {
  noteBeforePath: string
  /** Если не задано, показывается типовое имя файла. */
  contentFileHint?: string
}

export function IssueFooter({ noteBeforePath, contentFileHint }: Props) {
  const path = contentFileHint ?? DEFAULT_ISSUE_FILE_HINT
  return (
    <footer className="np-footer">
      <p lang="ru">
        {noteBeforePath} <code className="np-code">{path}</code>.
      </p>
    </footer>
  )
}
