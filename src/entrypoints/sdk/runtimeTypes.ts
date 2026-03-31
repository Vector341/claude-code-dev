/**
 * Non-serializable / runtime SDK surface — minimal stubs for the CLI source tree.
 */
import type { z } from 'zod/v4'

export type AnyZodRawShape = z.ZodRawShape
export type InferShape<T extends AnyZodRawShape> = z.infer<z.ZodObject<T>>

export type EffortLevel = 'low' | 'medium' | 'high' | 'max'

export type ForkSessionOptions = {
  dir?: string
  upToMessageId?: string
  title?: string
}
export type ForkSessionResult = { sessionId: string }

export type GetSessionInfoOptions = { dir?: string }
export type GetSessionMessagesOptions = {
  dir?: string
  limit?: number
  offset?: number
  includeSystemMessages?: boolean
}

export type ListSessionsOptions = {
  dir?: string
  limit?: number
  offset?: number
}
export type SessionMutationOptions = { dir?: string }

export type InternalOptions = Record<string, unknown>
export type Options = Record<string, unknown>
export type InternalQuery = unknown
export type Query = unknown

export type SDKSessionOptions = Record<string, unknown>
export type SDKSession = unknown

export type SessionMessage = Record<string, unknown>

export type SdkMcpToolDefinition<T extends AnyZodRawShape = AnyZodRawShape> = {
  name: string
  inputSchema?: T
}

export type McpSdkServerConfigWithInstance = Record<string, unknown>
