import { Request, Response, NextFunction } from 'express'
import { prisma } from '../lib/prisma'
import { formatRoute, routeWithStops } from '../lib/routePresenter'
import { CreateStopSchema } from '../types/schemas'

// 获取所有站点
export const getAllStops = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stops = await prisma.busStop.findMany()

    res.json({
      success: true,
      data: stops,
    })
  } catch (error) {
    next(error)
  }
}

// 获取单个站点
export const getStopById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params

    const stop = await prisma.busStop.findUnique({
      where: { id },
    })

    if (!stop) {
      res.status(404).json({
        success: false,
        message: 'Stop not found',
      })
      return
    }

    res.json({
      success: true,
      data: stop,
    })
  } catch (error) {
    next(error)
  }
}

// 获取途经某站点的所有线路
export const getRoutesByStop = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params

    const routes = await prisma.busRoute.findMany({
      ...routeWithStops,
      where: {
        routeStops: {
          some: { stopId: id },
        },
      },
    })

    res.json({
      success: true,
      data: routes.map(formatRoute),
    })
  } catch (error) {
    next(error)
  }
}

// 创建新站点
export const createStop = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = CreateStopSchema.parse(req.body)

    const stop = await prisma.busStop.create({
      data,
    })

    res.status(201).json({
      success: true,
      data: stop,
    })
  } catch (error) {
    next(error)
  }
}

// 更新站点
export const updateStop = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    const data = CreateStopSchema.partial().parse(req.body)

    const stop = await prisma.busStop.update({
      where: { id },
      data,
    })

    res.json({
      success: true,
      data: stop,
    })
  } catch (error) {
    next(error)
  }
}

// 删除站点
export const deleteStop = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params

    await prisma.busStop.delete({
      where: { id },
    })

    res.json({
      success: true,
      message: 'Stop deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}
