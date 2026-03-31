import type { z } from 'zod/v4'
import * as s from './controlSchemas.js'

export type SDKControlRequest = z.infer<
  ReturnType<typeof s.SDKControlRequestSchema>
>
export type SDKControlResponse = z.infer<
  ReturnType<typeof s.SDKControlResponseSchema>
>
export type SDKControlCancelRequest = z.infer<
  ReturnType<typeof s.SDKControlCancelRequestSchema>
>
export type SDKControlPermissionRequest = z.infer<
  ReturnType<typeof s.SDKControlPermissionRequestSchema>
>
export type StdoutMessage = z.infer<
  ReturnType<typeof s.StdoutMessageSchema>
>
export type StdinMessage = z.infer<
  ReturnType<typeof s.StdinMessageSchema>
>
