import type { ApiResponse, HealthResponse } from './types'

export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch('/api/health', {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  const body = (await response.json()) as ApiResponse<HealthResponse>

  if (!body.success || !body.data) {
    throw new Error(body.error?.message ?? '백엔드 응답을 확인할 수 없습니다.')
  }

  return body.data
}
