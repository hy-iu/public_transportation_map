import { Prisma } from '@prisma/client'

export const routeWithStops = Prisma.validator<Prisma.BusRouteDefaultArgs>()({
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

export type RouteWithStops = Prisma.BusRouteGetPayload<typeof routeWithStops>

export const formatRoute = (route: RouteWithStops) => ({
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
  stops: route.routeStops.map(({ stop }) => ({
    id: stop.id,
    name: stop.name,
    latitude: stop.latitude,
    longitude: stop.longitude,
    description: stop.description,
  })),
})
