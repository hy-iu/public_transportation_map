// 公交站点类型
export interface BusStop {
  id: string
  name: string
  latitude: number
  longitude: number
  description?: string
}

// 公交线路类型
export interface BusRoute {
  id: string
  routeNumber: string
  routeName: string
  color: string
  stops: BusStop[]
  type: 'city' | 'suburban' | 'express'
  operatingHours: {
    start: string
    end: string
  }
  frequency?: number // 发车间隔（分钟）
}

// 地图视图状态
export interface MapViewState {
  center: [number, number]
  zoom: number
}

// API响应类型
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

// 路线查询参数
export interface RouteQueryParams {
  routeNumber?: string
  type?: string
  searchText?: string
}
