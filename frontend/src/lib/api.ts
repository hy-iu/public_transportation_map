import axios from 'axios'
import type { BusRoute, BusStop, ApiResponse, RouteQueryParams } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 获取所有公交线路
export const getAllRoutes = async (): Promise<BusRoute[]> => {
  const response = await apiClient.get<ApiResponse<BusRoute[]>>('/routes')
  return response.data.data
}

// 根据查询参数获取线路
export const getRoutesByQuery = async (params: RouteQueryParams): Promise<BusRoute[]> => {
  const response = await apiClient.get<ApiResponse<BusRoute[]>>('/routes/search', { params })
  return response.data.data
}

// 获取单条线路详情
export const getRouteById = async (routeId: string): Promise<BusRoute> => {
  const response = await apiClient.get<ApiResponse<BusRoute>>(`/routes/${routeId}`)
  return response.data.data
}

// 获取所有站点
export const getAllStops = async (): Promise<BusStop[]> => {
  const response = await apiClient.get<ApiResponse<BusStop[]>>('/stops')
  return response.data.data
}

// 获取站点详情
export const getStopById = async (stopId: string): Promise<BusStop> => {
  const response = await apiClient.get<ApiResponse<BusStop>>(`/stops/${stopId}`)
  return response.data.data
}

// 获取途经某站点的所有线路
export const getRoutesByStop = async (stopId: string): Promise<BusRoute[]> => {
  const response = await apiClient.get<ApiResponse<BusRoute[]>>(`/stops/${stopId}/routes`)
  return response.data.data
}

export default apiClient
