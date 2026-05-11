import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100svh',
            padding: '1.75rem',
            background: '#f4f1e8',
            color: '#1b1816',
            fontFamily: 'system-ui, sans-serif',
            lineHeight: 1.55,
          }}
        >
          <h1 style={{ fontSize: '1.25rem', marginTop: 0 }}>Ошибка при отрисовке</h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.92rem' }}>
            {this.state.error.message}
          </pre>
          <p>Подробности — в консоли браузера: F12 → вкладка Console.</p>
        </div>
      )
    }

    return this.props.children
  }
}
