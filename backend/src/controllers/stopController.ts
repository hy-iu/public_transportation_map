import { Request, Response, NextFunction } from 'express'
import { prisma } from '../lib/prisma'
import { CreateStopSchema } from '../types/schemas'

// 获取所有站点
export const getAllStops = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  void req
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
): Promise<void | Response<any, Record<string, any>>> => {
  try {
    const { id } = req.params

    const stop = await prisma.busStop.findUnique({
      where: { id },
    })

    if (!stop) {
      return res.status(404).json({
        success: false,
        message: 'Stop not found',
      })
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

    const routeStops = await prisma.routeStop.findMany({
      where: { stopId: id },
      include: {
        route: {
          include: {
            routeStops: {
              include: {
                stop: true,
              },
              orderBy: {
                sequence: 'asc',
              },
            },
          },
        },
      },
    })

    const routes = routeStops.map((rs: { route: { id: any; routeNumber: any; routeName: any; color: any; type: string; startTime: any; endTime: any; frequency: any; routeStops: { stop: { id: any; name: any; latitude: any; longitude: any; description: any } }[] } }) => ({
      id: rs.route.id,
      routeNumber: rs.route.routeNumber,
      routeName: rs.route.routeName,
      color: rs.route.color,
      type: rs.route.type.toLowerCase(),
      operatingHours: {
        start: rs.route.startTime,
        end: rs.route.endTime,
      },
      frequency: rs.route.frequency,
      stops: rs.route.routeStops.map((rst: { stop: { id: any; name: any; latitude: any; longitude: any; description: any } }) => ({
        id: rst.stop.id,
        name: rst.stop.name,
        latitude: rst.stop.latitude,
        longitude: rst.stop.longitude,
        description: rst.stop.description,
      })),
    }))

    res.json({
      success: true,
      data: routes,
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
