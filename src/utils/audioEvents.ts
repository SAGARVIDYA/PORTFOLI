export const AUDIO_START_EVENT = 'portfolio:audio-start'
export const OPEN_CASE_STUDY_EVENT = 'portfolio:open-case-study'

export function notifyAudioStart(sourceId: string): void {
  if (typeof window === 'undefined') {
    return
  }
  window.dispatchEvent(
    new CustomEvent<{ sourceId: string }>(AUDIO_START_EVENT, {
      detail: { sourceId },
    }),
  )
}

export function subscribeAudioStart(
  ownSourceId: string,
  onOtherStarted: () => void,
): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }
  const handler = (event: Event) => {
    const custom = event as CustomEvent<{ sourceId?: string }>
    if (custom.detail?.sourceId && custom.detail.sourceId !== ownSourceId) {
      onOtherStarted()
    }
  }
  window.addEventListener(AUDIO_START_EVENT, handler)
  return () => window.removeEventListener(AUDIO_START_EVENT, handler)
}

export function triggerOpenCaseStudy(projectId: string): void {
  if (typeof window === 'undefined') {
    return
  }
  window.dispatchEvent(
    new CustomEvent<{ projectId: string }>(OPEN_CASE_STUDY_EVENT, {
      detail: { projectId },
    }),
  )
}

export function subscribeOpenCaseStudy(
  onOpen: (projectId: string) => void,
): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }
  const handler = (event: Event) => {
    const custom = event as CustomEvent<{ projectId?: string }>
    if (custom.detail?.projectId) {
      onOpen(custom.detail.projectId)
    }
  }
  window.addEventListener(OPEN_CASE_STUDY_EVENT, handler)
  return () => window.removeEventListener(OPEN_CASE_STUDY_EVENT, handler)
}
