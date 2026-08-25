import { Request, Response, NextFunction } from 'express'
import { Prisma } from '@prisma/client'
import { ZodError } from 'zod'

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Error:', err)

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: 'Invalid request data',
      error: err.flatten(),
    })
    return
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const status = err.code === 'P2025' ? 404 : err.code === 'P2002' || err.code === 'P2003' ? 409 : 500
    const message = status === 404 ? 'Resource not found' : status === 409 ? 'Request conflicts with existing data' : 'Internal server error'

    res.status(status).json({ success: false, message })
    return
  }

  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' && err instanceof Error ? err.stack : undefined,
  })
}
