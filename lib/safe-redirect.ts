/**
 * Returns the path when it is a same-site path ("/room/room1"), otherwise null.
 * Rejects absolute URLs ("https://evil.example"), protocol-relative URLs ("//evil.example"),
 * backslash tricks ("/\evil.example") and the site root, so a login link cannot send
 * the user to another website after they sign in.
 */
export function safeRedirectPath(path: string | null | undefined): string | null {
  if (!path || path === "/") return null
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return null
  if (/[\u0000-\u001f]/.test(path)) return null
  return path
}
