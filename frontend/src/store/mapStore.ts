import { create } from 'zustand'
import type { BusRoute, BusStop, MapViewState } from '@/types'

interface MapStore {
  // 地图状态
  mapView: MapViewState
  setMapView: (view: MapViewState) => void
  
  // 选中的线路
  selectedRoute: BusRoute | null
  setSelectedRoute: (route: BusRoute | null) => void
  
  // 选中的站点
  selectedStop: BusStop | null
  setSelectedStop: (stop: BusStop | null) => void
  
  // 显示的线路列表（用于过滤）
  visibleRoutes: string[]
  setVisibleRoutes: (routeIds: string[]) => void
  toggleRouteVisibility: (routeId: string) => void
  
  // 搜索文本
  searchText: string
  setSearchText: (text: string) => void
}

export const useMapStore = create<MapStore>((set) => ({
  mapView: {
    center: [
      Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_CENTER_LAT) || 39.9042,
      Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_CENTER_LNG) || 116.4074,
    ],
    zoom: Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_ZOOM) || 12,
  },
  setMapView: (view) => set({ mapView: view }),
  
  selectedRoute: null,
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  
  selectedStop: null,
  setSelectedStop: (stop) => set({ selectedStop: stop }),
  
  visibleRoutes: [],
  setVisibleRoutes: (routeIds) => set({ visibleRoutes: routeIds }),
  toggleRouteVisibility: (routeId) =>
    set((state) => ({
      visibleRoutes: state.visibleRoutes.includes(routeId)
        ? state.visibleRoutes.filter((id) => id !== routeId)
        : [...state.visibleRoutes, routeId],
    })),
  
  searchText: '',
  setSearchText: (text) => set({ searchText: text }),
}))
