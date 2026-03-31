/**
 * Stub for the internal Claude-in-Chrome MCP package (not published).
 */

export const BROWSER_TOOLS: Array<{ name: string }> = []

export type PermissionMode =
  | 'ask'
  | 'skip_all_permission_checks'
  | 'follow_a_plan'

export interface Logger {
  silly(message: string, ...args: unknown[]): void
  debug(message: string, ...args: unknown[]): void
  info(message: string, ...args: unknown[]): void
  warn(message: string, ...args: unknown[]): void
  error(message: string, ...args: unknown[]): void
}

export type ClaudeForChromeContext = Record<string, unknown>

export function createClaudeForChromeMcpServer(
  _ctx: ClaudeForChromeContext,
): { connect: (transport: unknown) => Promise<void> } {
  return {
    async connect() {
      throw new Error(
        'Claude-in-Chrome MCP server is not available in this source snapshot.',
      )
    },
  }
}
