export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString()
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
