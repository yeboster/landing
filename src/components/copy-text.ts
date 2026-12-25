/**
 * Copies `text` and reports whether it worked. Never throws: some in-app
 * browsers have no `navigator.clipboard` at all, and others reject the write.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
