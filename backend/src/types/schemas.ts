import { z } from 'zod'

export const RouteQuerySchema = z.object({
  routeNumber: z.string().optional(),
  type: z.enum(['CITY', 'SUBURBAN', 'EXPRESS']).optional(),
  searchText: z.string().optional(),
})

export const CreateRouteSchema = z.object({
  routeNumber: z.string().min(1),
  routeName: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  type: z.enum(['CITY', 'SUBURBAN', 'EXPRESS']).default('CITY'),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  frequency: z.number().int().positive().optional(),
  stopIds: z.array(z.string()).min(2),
})

export const UpdateRouteSchema = CreateRouteSchema.partial()

export const CreateStopSchema = z.object({
  name: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  description: z.string().optional(),
})

export type RouteQuery = z.infer<typeof RouteQuerySchema>
export type CreateRouteInput = z.infer<typeof CreateRouteSchema>
export type UpdateRouteInput = z.infer<typeof UpdateRouteSchema>
export type CreateStopInput = z.infer<typeof CreateStopSchema>
