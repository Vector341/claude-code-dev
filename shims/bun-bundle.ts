/**
 * Dev shim for Anthropic's internal `bun:bundle` module (compile-time feature flags).
 * Default false matches external/public builds and avoids loading ant-only modules
 * missing from this source tree.
 */
export function feature(_name: string): boolean {
  return false
}
