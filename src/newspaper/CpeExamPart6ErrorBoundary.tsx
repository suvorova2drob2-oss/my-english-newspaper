import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  fallback: string
}

type State = {
  error: Error | null
}

/** Не даёт ошибке рендера Part 6 «уронить» весь экран — типично рассинхрон body / removed. */
export class CpeExamPart6ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[Part 6]', error, info.componentStack)
  }

  override render() {
    if (this.state.error) {
      return (
        <p className="np-cpe-exam-error" role="alert" lang="ru">
          {this.props.fallback}
        </p>
      )
    }
    return this.props.children
  }
}
