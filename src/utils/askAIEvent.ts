export const ASK_AI_EVENT = 'portfolio:ask-ai'

export interface AskAIEventDetail {
  prompt?: string
}

export function triggerAskAI(prompt?: string): void {
  if (typeof window === 'undefined') {
    return
  }
  window.dispatchEvent(
    new CustomEvent<AskAIEventDetail>(ASK_AI_EVENT, { detail: { prompt } }),
  )
}
