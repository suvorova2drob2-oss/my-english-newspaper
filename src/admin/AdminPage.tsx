import { startTransition, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MAGAZINE_TOPICS, type TopicId } from '../content/magazineTopics'
import { READING_LEVEL_ORDER, type ReadingLevelId } from '../content/readingLevels'
import { logoutAdmin, useAdminSession } from '../lib/adminAuth'
import {
  buildGuidedLevelDraft,
  buildGuidedStoryRecord,
  getNextGeneratedIssueNo,
  type GuidedLevelDraft,
  type GuidedStoryBuildResult,
} from '../lib/guidedStoryBuilder'
import {
  parseImportedStoryBundle,
  STORY_IMPORT_REQUIREMENTS,
  STORY_IMPORT_TEMPLATE_FILES,
} from '../lib/importStoryBundle'
import {
  removeImportedStory,
  upsertImportedStory,
  useImportedStories,
} from '../lib/importedStoriesStorage'

type ImportFeedback =
  | {
      kind: 'success'
      lines: string[]
      warnings: string[]
    }
  | {
      kind: 'error'
      lines: string[]
      warnings: string[]
    }
  | null

type GuidedFormState = {
  headline: string
  standfirst: string
  text: string
  keywords: string
  cardTeaserRu: string
  cardHookEn: string
}

const GUIDED_LEVEL_SEQUENCE: ReadingLevelId[] = [
  'elementary',
  'intermediate',
  'elite',
]

function downloadTemplate(fileName: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  })
  const href = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = href
  anchor.download = fileName
  anchor.click()
  URL.revokeObjectURL(href)
}

function storyMutationErrorMessage(status?: number): string {
  if (status === 401) return 'Сессия истекла — войдите заново и повторите попытку.'
  if (status === 400) return 'Сервер отклонил материал (некорректные данные).'
  return 'Не удалось сохранить на сервере — проверьте подключение и попробуйте снова.'
}

function emptyGuidedForm(): GuidedFormState {
  return {
    headline: '',
    standfirst: '',
    text: '',
    keywords: '',
    cardTeaserRu: '',
    cardHookEn: '',
  }
}

export default function AdminPage() {
  const session = useAdminSession()
  const importedStories = useImportedStories()
  const [files, setFiles] = useState<File[]>([])
  const [feedback, setFeedback] = useState<ImportFeedback>(null)
  const [busy, setBusy] = useState(false)
  const [guidedTopicId, setGuidedTopicId] = useState<TopicId>('culture')
  const [guidedOpen, setGuidedOpen] = useState(false)
  const [guidedStepIndex, setGuidedStepIndex] = useState(0)
  const [guidedIssueNo, setGuidedIssueNo] = useState(() => getNextGeneratedIssueNo())
  const [guidedForm, setGuidedForm] = useState<GuidedFormState>(() => emptyGuidedForm())
  const [guidedDrafts, setGuidedDrafts] = useState<Partial<Record<ReadingLevelId, GuidedLevelDraft>>>({})
  const [guidedError, setGuidedError] = useState<string | null>(null)
  const [guidedPreview, setGuidedPreview] = useState<GuidedStoryBuildResult | null>(null)

  const orderedStories = useMemo(
    () =>
      [...importedStories].sort((a, b) => {
        return Date.parse(b.importedAt) - Date.parse(a.importedAt)
      }),
    [importedStories],
  )
  const activeGuidedLevel = GUIDED_LEVEL_SEQUENCE[guidedStepIndex] ?? 'elementary'

  const openGuidedWizard = () => {
    startTransition(() => {
      setGuidedIssueNo(getNextGeneratedIssueNo())
      setGuidedStepIndex(0)
      setGuidedDrafts({})
      setGuidedForm(emptyGuidedForm())
      setGuidedError(null)
      setGuidedOpen(true)
    })
  }

  const closeGuidedWizard = () => {
    startTransition(() => {
      setGuidedOpen(false)
      setGuidedError(null)
    })
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = Array.from(event.target.files ?? [])
    startTransition(() => {
      setFiles(next)
      setFeedback(null)
    })
  }

  const handleImport = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    const result = await parseImportedStoryBundle(files)
    if (!result.ok) {
      startTransition(() => {
        setFeedback({
          kind: 'error',
          lines: result.errors,
          warnings: result.warnings,
        })
      })
      setBusy(false)
      return
    }

    const saved = await upsertImportedStory(result.record)
    if (!saved.ok) {
      startTransition(() => {
        setFeedback({
          kind: 'error',
          lines: [storyMutationErrorMessage(saved.status)],
          warnings: [],
        })
      })
      setBusy(false)
      return
    }
    startTransition(() => {
      setFeedback({
        kind: 'success',
        lines: [
          `Материал "${result.record.manifest.storyTitle}" импортирован.`,
          `Уровней загружено: ${result.record.entries.length}.`,
        ],
        warnings: result.warnings,
      })
      setFiles([])
    })
    setBusy(false)
  }

  const handleDelete = async (storyId: string) => {
    const removed = await removeImportedStory(storyId)
    startTransition(() => {
      setFeedback(
        removed.ok
          ? {
              kind: 'success',
              lines: [`Материал ${storyId} удалён с сервера.`],
              warnings: [],
            }
          : {
              kind: 'error',
              lines: [storyMutationErrorMessage(removed.status)],
              warnings: [],
            },
      )
    })
  }

  const handleGuidedSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (
      !guidedForm.headline.trim() ||
      !guidedForm.standfirst.trim() ||
      !guidedForm.text.trim() ||
      !guidedForm.keywords.trim() ||
      !guidedForm.cardTeaserRu.trim() ||
      !guidedForm.cardHookEn.trim()
    ) {
      setGuidedError(
        'Для этого уровня заполните заголовок, подзаголовок, текст, ключевые слова и оба блока для карточки на главной.',
      )
      return
    }

    const draft = buildGuidedLevelDraft(
      {
        levelId: activeGuidedLevel,
        headline: guidedForm.headline.trim(),
        standfirst: guidedForm.standfirst.trim(),
        text: guidedForm.text.trim(),
        keywords: guidedForm.keywords.trim(),
        cardTeaserRu: guidedForm.cardTeaserRu.trim(),
        cardHookEn: guidedForm.cardHookEn.trim(),
      },
      guidedTopicId,
      guidedIssueNo,
    )

    const nextDrafts = {
      ...guidedDrafts,
      [activeGuidedLevel]: draft,
    }

    const isLastStep = guidedStepIndex === GUIDED_LEVEL_SEQUENCE.length - 1
    if (!isLastStep) {
      startTransition(() => {
        setGuidedDrafts(nextDrafts)
        setGuidedStepIndex((step) => step + 1)
        setGuidedForm(emptyGuidedForm())
        setGuidedError(null)
      })
      return
    }

    const orderedDrafts = GUIDED_LEVEL_SEQUENCE.map((levelId) => {
      return nextDrafts[levelId]
    }).filter((item): item is GuidedLevelDraft => Boolean(item))

    if (orderedDrafts.length !== GUIDED_LEVEL_SEQUENCE.length) {
      setGuidedError('Не удалось собрать все три уровня. Повторите мастер заново.')
      return
    }

    const built = buildGuidedStoryRecord(guidedTopicId, orderedDrafts)
    const saved = await upsertImportedStory(built.record)
    if (!saved.ok) {
      setGuidedError(storyMutationErrorMessage(saved.status))
      return
    }

    startTransition(() => {
      setGuidedPreview(built)
      setGuidedOpen(false)
      setGuidedDrafts({})
      setGuidedForm(emptyGuidedForm())
      setGuidedStepIndex(0)
      setGuidedError(null)
      setFeedback({
        kind: 'success',
        lines: [
          `Сюжет "${built.record.manifest.storyTitle}" создан внутренним генератором.`,
          `Сформированы JSON для уровней: Elementary, Intermediate и Elite.`,
        ],
        warnings: [],
      })
    })
  }

  return (
    <main className="admin-shell">
      <section className="admin-panel">
        <div className="admin-topline">
          <div>
            <p className="admin-kicker">Study Herald Admin</p>
            <h1 className="admin-title">Импорт новых материалов</h1>
            <p className="admin-lead">
              Вход и загруженные материалы хранятся на сервере — добавленные сюжеты
              видны всем посетителям сайта, а не только в этом браузере.
            </p>
          </div>
          <div className="admin-actions">
            <Link to="/" className="admin-link">
              Открыть сайт
            </Link>
            <button
              className="admin-button admin-button--ghost"
              type="button"
              onClick={logoutAdmin}
            >
              Выйти
            </button>
          </div>
        </div>

        <div className="admin-meta-grid">
          <div className="admin-card">
            <h2>Текущая сессия</h2>
            <p>
              <strong>Пользователь:</strong>{' '}
              {session.status === 'authenticated' ? session.username : 'admin'}
            </p>
            <p>
              <strong>Вход:</strong>{' '}
              {session.status === 'authenticated'
                ? new Date(session.loggedInAt).toLocaleString('ru-RU')
                : '—'}
            </p>
          </div>

          <div className="admin-card">
            <h2>Что загружать</h2>
            <p>
              Один импорт = один набор JSON-файлов. Минимум нужен{' '}
              <code>manifest.json</code>, затем issue и lexicon для каждого
              уровня, который указан в manifest.
            </p>
          </div>
        </div>

        <section className="admin-card">
          <div className="admin-section-head">
            <div>
              <h2>Пошаговый мастер из текста</h2>
              <p>
                Вводишь по очереди тексты для уровней Elementary, Intermediate и Elite.
                Админка сама преобразует их в JSON выпуска и JSON быстрого словаря.
              </p>
            </div>
            <div className="admin-guided-controls">
              <label className="admin-inline-field">
                <span>Рубрика</span>
                <select
                  className="admin-input"
                  value={guidedTopicId}
                  onChange={(event) => setGuidedTopicId(event.target.value as TopicId)}
                >
                  {MAGAZINE_TOPICS.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.labelEn} · {topic.labelRu}
                    </option>
                  ))}
                </select>
              </label>
              <button className="admin-button" type="button" onClick={openGuidedWizard}>
                Создать сюжет из текста
              </button>
            </div>
          </div>
          <p className="admin-muted">
            Формат ключевых слов: одна строка = одно выражение, например
            {' '}
            <code>night market — ночной рынок</code>.
          </p>
        </section>

        <section className="admin-card">
          <div className="admin-section-head">
            <div>
              <h2>Шаблоны файлов</h2>
              <p>
                Эти шаблоны можно скачать и заполнить как основу для нового
                материала.
              </p>
            </div>
            <div className="admin-template-actions">
              {STORY_IMPORT_TEMPLATE_FILES.map((template) => (
                <button
                  key={template.fileName}
                  className="admin-button admin-button--ghost"
                  type="button"
                  onClick={() => downloadTemplate(template.fileName, template.data)}
                >
                  Скачать {template.fileName}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-section-head">
            <div>
              <h2>Загрузка набора</h2>
              <p>
                Выберите все JSON-файлы одного сюжета сразу: manifest и все
                файлы уровней, на которые он ссылается.
              </p>
            </div>
          </div>

          <form className="admin-form" onSubmit={handleImport}>
            <label className="admin-upload">
              <span>JSON-файлы сюжета</span>
              <input
                className="admin-input"
                type="file"
                accept=".json,application/json"
                multiple
                onChange={handleFileChange}
              />
            </label>

            <div className="admin-file-list">
              {files.length > 0 ? (
                files.map((file) => (
                  <span key={`${file.name}:${file.size}`} className="admin-file-pill">
                    {file.name}
                  </span>
                ))
              ) : (
                <span className="admin-muted">Файлы пока не выбраны.</span>
              )}
            </div>

            <button className="admin-button" disabled={busy || files.length === 0} type="submit">
              {busy ? 'Проверяю и импортирую…' : 'Импортировать материал'}
            </button>
          </form>

          {feedback ? (
            <div
              className={
                feedback.kind === 'success'
                  ? 'admin-alert admin-alert--success'
                  : 'admin-alert admin-alert--error'
              }
            >
              {feedback.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {feedback.warnings.length > 0 ? (
                <div className="admin-warning-block">
                  <strong>Предупреждения:</strong>
                  <ul>
                    {feedback.warnings.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        <section className="admin-card">
          <h2>Требования к файлам</h2>
          <div className="admin-requirements">
            {STORY_IMPORT_REQUIREMENTS.map((item) => (
              <article key={item.fileName} className="admin-requirement">
                <div className="admin-requirement-head">
                  <h3>{item.fileName}</h3>
                  <span
                    className={
                      item.required
                        ? 'admin-badge admin-badge--required'
                        : 'admin-badge'
                    }
                  >
                    {item.required ? 'Обязательный' : 'Опциональный'}
                  </span>
                </div>
                <p>{item.description}</p>
                <ul>
                  {item.requirements.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <h2>Импортированные материалы</h2>
          {orderedStories.length === 0 ? (
            <p className="admin-muted">Пока нет загруженных материалов.</p>
          ) : (
            <div className="admin-story-list">
              {orderedStories.map((story) => (
                <article key={story.id} className="admin-story">
                  <div className="admin-story-head">
                    <div>
                      <h3>{story.manifest.storyTitle}</h3>
                      <p>
                        <code>{story.manifest.storyId}</code> · тема{' '}
                        <code>{story.manifest.topicId}</code>
                      </p>
                      <p>
                        Импорт: {new Date(story.importedAt).toLocaleString('ru-RU')}
                      </p>
                    </div>
                    <button
                      className="admin-button admin-button--danger"
                      type="button"
                      onClick={() => handleDelete(story.manifest.storyId)}
                    >
                      Удалить
                    </button>
                  </div>

                  <div className="admin-level-grid">
                    {story.entries
                      .slice()
                      .sort(
                        (a, b) =>
                          READING_LEVEL_ORDER.indexOf(a.levelId) -
                          READING_LEVEL_ORDER.indexOf(b.levelId),
                      )
                      .map((entry) => (
                        <div key={entry.slug} className="admin-level-card">
                          <strong>{entry.levelId}</strong>
                          <span>{entry.cardTitle}</span>
                          <code>#{`/issue/${entry.slug}`}</code>
                        </div>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {guidedPreview ? (
          <section className="admin-card">
            <div className="admin-section-head">
              <div>
                <h2>JSON последнего сгенерированного сюжета</h2>
                <p>
                  Эти файлы уже сохранены во внутренний каталог сайта и их можно
                  отдельно скачать как готовый JSON-набор.
                </p>
              </div>
              <div className="admin-template-actions">
                <button
                  className="admin-button admin-button--ghost"
                  type="button"
                  onClick={() =>
                    downloadTemplate('manifest.generated.json', guidedPreview.previews.manifestJson)
                  }
                >
                  Скачать manifest
                </button>
                {guidedPreview.previews.levels.map((level) => (
                  <button
                    key={`dl-${level.levelId}-issue`}
                    className="admin-button admin-button--ghost"
                    type="button"
                    onClick={() =>
                      downloadTemplate(
                        `${level.levelId}-issue.generated.json`,
                        level.issueJson,
                      )
                    }
                  >
                    Скачать {level.levelId} issue
                  </button>
                ))}
                {guidedPreview.previews.levels.map((level) => (
                  <button
                    key={`dl-${level.levelId}-lexicon`}
                    className="admin-button admin-button--ghost"
                    type="button"
                    onClick={() =>
                      downloadTemplate(
                        `${level.levelId}-lexicon.generated.json`,
                        level.lexiconJson,
                      )
                    }
                  >
                    Скачать {level.levelId} lexicon
                  </button>
                ))}
              </div>
            </div>
            <div className="admin-json-stack">
              <details className="admin-json-card" open>
                <summary>manifest.json</summary>
                <pre>{JSON.stringify(guidedPreview.previews.manifestJson, null, 2)}</pre>
              </details>
              {guidedPreview.previews.levels.map((level) => (
                <details key={level.levelId} className="admin-json-card">
                  <summary>{level.levelId}-issue.generated.json</summary>
                  <pre>{JSON.stringify(level.issueJson, null, 2)}</pre>
                </details>
              ))}
              {guidedPreview.previews.levels.map((level) => (
                <details key={`${level.levelId}-lexicon`} className="admin-json-card">
                  <summary>{level.levelId}-lexicon.generated.json</summary>
                  <pre>{JSON.stringify(level.lexiconJson, null, 2)}</pre>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </section>

      {guidedOpen ? (
        <div className="admin-modal-backdrop" role="presentation" onClick={closeGuidedWizard}>
          <section
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guided-level-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-head">
              <div>
                <p className="admin-kicker">Guided Story Builder</p>
                <h2 id="guided-level-title" className="admin-title admin-title--modal">
                  {activeGuidedLevel[0]!.toUpperCase()}
                  {activeGuidedLevel.slice(1)}
                </h2>
                <p className="admin-lead">
                  Шаг {guidedStepIndex + 1} из {GUIDED_LEVEL_SEQUENCE.length}. После загрузки этого
                  уровня откроется следующий.
                </p>
              </div>
              <button className="admin-button admin-button--ghost" type="button" onClick={closeGuidedWizard}>
                Закрыть
              </button>
            </div>

            <div className="admin-step-strip">
              {GUIDED_LEVEL_SEQUENCE.map((levelId, index) => (
                <span
                  key={levelId}
                  className={
                    index === guidedStepIndex
                      ? 'admin-step admin-step--active'
                      : guidedDrafts[levelId]
                        ? 'admin-step admin-step--done'
                        : 'admin-step'
                  }
                >
                  {levelId}
                </span>
              ))}
            </div>

            <form className="admin-form" onSubmit={handleGuidedSubmit}>
              <label className="admin-field">
                <span>Заголовок</span>
                <input
                  className="admin-input"
                  value={guidedForm.headline}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, headline: event.target.value }))
                  }
                />
              </label>

              <label className="admin-field">
                <span>Подзаголовок (короткий текст под заголовком статьи)</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={3}
                  value={guidedForm.standfirst}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, standfirst: event.target.value }))
                  }
                />
              </label>

              <label className="admin-field">
                <span>Текст</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={12}
                  value={guidedForm.text}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, text: event.target.value }))
                  }
                />
              </label>

              <label className="admin-field">
                <span>Ключевые слова</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={8}
                  value={guidedForm.keywords}
                  placeholder={'night market — ночной рынок\nvendors — продавцы'}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, keywords: event.target.value }))
                  }
                />
              </label>

              <label className="admin-field">
                <span>Тизер на главной (по-русски, под названием карточки)</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={3}
                  value={guidedForm.cardTeaserRu}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, cardTeaserRu: event.target.value }))
                  }
                />
              </label>

              <label className="admin-field">
                <span>Хук на главной (по-английски, вторая строка карточки)</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={2}
                  value={guidedForm.cardHookEn}
                  onChange={(event) =>
                    setGuidedForm((prev) => ({ ...prev, cardHookEn: event.target.value }))
                  }
                />
              </label>

              {guidedError ? (
                <p className="admin-alert admin-alert--error">{guidedError}</p>
              ) : null}

              <div className="admin-modal-actions">
                <button className="admin-button" type="submit">
                  {guidedStepIndex === GUIDED_LEVEL_SEQUENCE.length - 1
                    ? 'Загрузить и сохранить сюжет'
                    : 'Загрузить и открыть следующий уровень'}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </main>
  )
}
