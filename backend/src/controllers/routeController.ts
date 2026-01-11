import { Request, Response, NextFunction } from 'express'
import { prisma } from '../lib/prisma'
import { RouteQuerySchema, CreateRouteSchema } from '../types/schemas'

// 转换数据库模型为API响应格式
const formatRoute = (route: any) => ({
  id: route.id,
  routeNumber: route.routeNumber,
  routeName: route.routeName,
  color: route.color,
  type: route.type.toLowerCase(),
  operatingHours: {
    start: route.startTime,
    end: route.endTime,
  },
  frequency: route.frequency,
  stops: route.routeStops
    ?.sort((a: any, b: any) => a.sequence - b.sequence)
    .map((rs: any) => ({
      id: rs.stop.id,
      name: rs.stop.name,
      latitude: rs.stop.latitude,
      longitude: rs.stop.longitude,
      description: rs.stop.description,
    })) || [],
})

// 获取所有线路
export const getAllRoutes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    void req
  try {
    const routes = await prisma.busRoute.findMany({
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
    })

    const formattedRoutes = routes.map(formatRoute)

    res.json({
      success: true,
      data: formattedRoutes,
    })
  } catch (error) {
    next(error)
  }
}

// 搜索线路
export const searchRoutes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const query = RouteQuerySchema.parse(req.query)
    
    const where: any = {}
    
    if (query.routeNumber) {
      where.routeNumber = {
        contains: query.routeNumber,
        mode: 'insensitive',
      }
    }
    
    if (query.type) {
      where.type = query.type
    }
    
    if (query.searchText) {
      where.OR = [
        { routeNumber: { contains: query.searchText, mode: 'insensitive' } },
        { routeName: { contains: query.searchText, mode: 'insensitive' } },
      ]
    }

    const routes = await prisma.busRoute.findMany({
      where,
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
    })

    const formattedRoutes = routes.map(formatRoute)

    res.json({
      success: true,
      data: formattedRoutes,
    })
  } catch (error) {
    next(error)
  }
}

// 获取单条线路
export const getRouteById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params

    const route = await prisma.busRoute.findUnique({
      where: { id },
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
    })

    if (!route) {
      res.status(404).json({
        success: false,
        message: 'Route not found',
      })
      return
    }

    res.json({
      success: true,
      data: formatRoute(route),
    })
  } catch (error) {
    next(error)
  }
}

// 创建新线路
export const createRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = CreateRouteSchema.parse(req.body)

    const route = await prisma.busRoute.create({
      data: {
        routeNumber: data.routeNumber,
        routeName: data.routeName,
        color: data.color || '#3b82f6',
        type: data.type,
        startTime: data.startTime,
        endTime: data.endTime,
        frequency: data.frequency,
        routeStops: {
          create: data.stopIds.map((stopId, index) => ({
            stopId,
            sequence: index + 1,
          })),
        },
      },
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
    })

    res.status(201).json({
      success: true,
      data: formatRoute(route),
    })
  } catch (error) {
    next(error)
  }
}

// 更新线路
export const updateRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    const data = CreateRouteSchema.partial().parse(req.body)

    const route = await prisma.busRoute.update({
      where: { id },
      data: {
        routeNumber: data.routeNumber,
        routeName: data.routeName,
        color: data.color,
        type: data.type,
        startTime: data.startTime,
        endTime: data.endTime,
        frequency: data.frequency,
      },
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
    })

    res.json({
      success: true,
      data: formatRoute(route),
    })
  } catch (error) {
    next(error)
  }
}

// 删除线路
export const deleteRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params

    await prisma.busRoute.delete({
      where: { id },
    })

    res.json({
      success: true,
      message: 'Route deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}
