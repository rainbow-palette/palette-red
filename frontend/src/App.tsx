import { useEffect, useState } from 'react'
import { fetchHealth } from './api/health'
import type { HealthResponse } from './api/types'
import './App.css'

type LoadState =
  | { status: 'loading' }
  | { status: 'success'; health: HealthResponse }
  | { status: 'error'; message: string }

function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetchHealth(controller.signal)
      .then((health) => setState({ status: 'success', health }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : '알 수 없는 오류',
        })
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">FULL-STACK STARTER</p>
        <h1>Java 21 × TypeScript</h1>
        <p className="description">
          Spring Boot REST API와 React 프론트엔드가 연결된 협업용 기본 프로젝트입니다.
        </p>

        {state.status === 'loading' && <div className="status pending">백엔드 연결 확인 중…</div>}

        {state.status === 'error' && (
          <div className="status error">
            <strong>연결 실패</strong>
            <span>{state.message}</span>
            <small>backend를 먼저 실행했는지 확인하세요.</small>
          </div>
        )}

        {state.status === 'success' && (
          <div className="status success">
            <strong>백엔드 연결 성공</strong>
            <dl>
              <div><dt>상태</dt><dd>{state.health.status}</dd></div>
              <div><dt>Java</dt><dd>{state.health.javaVersion}</dd></div>
              <div><dt>서버 시간</dt><dd>{new Date(state.health.serverTime).toLocaleString('ko-KR')}</dd></div>
            </dl>
          </div>
        )}

        <div className="links">
          <a href="http://localhost:9680/swagger-ui.html" target="_blank" rel="noreferrer">Swagger UI</a>
          <a href="http://localhost:9680/h2-console" target="_blank" rel="noreferrer">H2 Console</a>
        </div>
      </section>
    </main>
  )
}

export default App
