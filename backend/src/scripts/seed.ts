import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 开始填充数据...')

  // 创建站点
  const stops = await Promise.all([
    // 1号线站点
    prisma.busStop.create({
      data: {
        name: '天安门东',
        latitude: 39.9088,
        longitude: 116.3974,
        description: '天安门广场东侧',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '王府井',
        latitude: 39.9141,
        longitude: 116.4074,
        description: '繁华商业街',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '东单',
        latitude: 39.9087,
        longitude: 116.4174,
        description: '地铁换乘站',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '建国门',
        latitude: 39.9065,
        longitude: 116.4354,
        description: '国贸商圈',
      },
    }),
    // 2号线站点
    prisma.busStop.create({
      data: {
        name: '前门',
        latitude: 39.8982,
        longitude: 116.3973,
        description: '历史文化区',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '天坛',
        latitude: 39.8825,
        longitude: 116.4074,
        description: '世界文化遗产',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '永定门',
        latitude: 39.8765,
        longitude: 116.3921,
        description: '南城地标',
      },
    }),
    // 3号线站点
    prisma.busStop.create({
      data: {
        name: '西单',
        latitude: 39.9079,
        longitude: 116.3774,
        description: '购物中心',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '复兴门',
        latitude: 39.9065,
        longitude: 116.3574,
        description: '金融街',
      },
    }),
    prisma.busStop.create({
      data: {
        name: '木樨地',
        latitude: 39.9088,
        longitude: 116.3374,
        description: '居民区',
      },
    }),
  ])

  console.log('✅ 站点创建完成')

  // 创建线路
  const route1 = await prisma.busRoute.create({
    data: {
      routeNumber: '1路',
      routeName: '天安门 - 建国门',
      color: '#FF6B6B',
      type: 'CITY',
      startTime: '05:30',
      endTime: '23:00',
      frequency: 5,
      routeStops: {
        create: [
          { stopId: stops[0].id, sequence: 1 },
          { stopId: stops[1].id, sequence: 2 },
          { stopId: stops[2].id, sequence: 3 },
          { stopId: stops[3].id, sequence: 4 },
        ],
      },
    },
  })

  const route2 = await prisma.busRoute.create({
    data: {
      routeNumber: '2路',
      routeName: '前门环线',
      color: '#4ECDC4',
      type: 'CITY',
      startTime: '06:00',
      endTime: '22:30',
      frequency: 8,
      routeStops: {
        create: [
          { stopId: stops[4].id, sequence: 1 },
          { stopId: stops[5].id, sequence: 2 },
          { stopId: stops[6].id, sequence: 3 },
          { stopId: stops[4].id, sequence: 4 },
        ],
      },
    },
  })

  const route3 = await prisma.busRoute.create({
    data: {
      routeNumber: '特1路',
      routeName: '西单快线',
      color: '#95E1D3',
      type: 'EXPRESS',
      startTime: '06:30',
      endTime: '22:00',
      frequency: 10,
      routeStops: {
        create: [
          { stopId: stops[7].id, sequence: 1 },
          { stopId: stops[8].id, sequence: 2 },
          { stopId: stops[9].id, sequence: 3 },
        ],
      },
    },
  })

  const route4 = await prisma.busRoute.create({
    data: {
      routeNumber: '郊1路',
      routeName: '城郊联络线',
      color: '#F38181',
      type: 'SUBURBAN',
      startTime: '05:00',
      endTime: '21:00',
      frequency: 15,
      routeStops: {
        create: [
          { stopId: stops[0].id, sequence: 1 },
          { stopId: stops[4].id, sequence: 2 },
          { stopId: stops[7].id, sequence: 3 },
          { stopId: stops[9].id, sequence: 4 },
        ],
      },
    },
  })

  console.log('✅ 线路创建完成')
  console.log(`
  📊 数据填充摘要:
  - 站点数: ${stops.length}
  - 线路数: 4
    - 1路: ${route1.routeNumber} (${route1.routeName})
    - 2路: ${route2.routeNumber} (${route2.routeName})
    - 特1路: ${route3.routeNumber} (${route3.routeName})
    - 郊1路: ${route4.routeNumber} (${route4.routeName})
  `)
}

main()
  .catch((e) => {
    console.error('❌ 数据填充失败:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
