'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAllRoutes } from '@/lib/api'
import { useMapStore } from '@/store/mapStore'
import { Search, MapPin, Clock, Eye, EyeOff } from 'lucide-react'
import type { BusRoute } from '@/types'

export default function Sidebar() {
  const [searchText, setSearchText] = useState('')
  const { selectedRoute, setSelectedRoute, hiddenRoutes, toggleRouteVisibility, setMapView } =
    useMapStore()

  const { data: routes = [], isLoading, isError } = useQuery({
    queryKey: ['routes'],
    queryFn: getAllRoutes,
  })

  const filteredRoutes = routes.filter(
    (route) =>
      route.routeNumber.toLowerCase().includes(searchText.toLowerCase()) ||
      route.routeName.toLowerCase().includes(searchText.toLowerCase())
  )

  const handleRouteClick = (route: BusRoute) => {
    setSelectedRoute(route)
    if (route.stops.length > 0) {
      // 将地图中心移动到线路的第一个站点
      const firstStop = route.stops[0]
      setMapView({
        center: [firstStop.latitude, firstStop.longitude],
        zoom: 14,
      })
    }
  }

  const getRouteTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      city: '市内',
      suburban: '郊区',
      express: '快线',
    }
    return labels[type] || type
  }

  return (
    <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* 搜索栏 */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索线路号或线路名..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* 线路列表 */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : isError ? (
          <div className="text-center py-8 px-4">
            <p className="text-red-600">线路数据加载失败，请稍后重试。</p>
          </div>
        ) : filteredRoutes.length === 0 ? (
          <div className="text-center py-8 px-4">
            <p className="text-gray-500">未找到匹配的线路</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredRoutes.map((route) => {
              const isVisible = !hiddenRoutes.includes(route.id)
              const isSelected = selectedRoute?.id === route.id

              return (
                <div
                  key={route.id}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-primary-50 border-l-4 border-primary-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex-1"
                      onClick={() => handleRouteClick(route)}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: route.color }}
                        />
                        <h3 className="font-bold text-lg">{route.routeNumber}</h3>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                          {getRouteTypeLabel(route.type)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{route.routeName}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span>{route.stops.length} 站</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>
                            {route.operatingHours.start} - {route.operatingHours.end}
                          </span>
                        </div>
                      </div>
                      {route.frequency && (
                        <p className="text-xs text-gray-500 mt-1">
                          发车间隔: {route.frequency} 分钟
                        </p>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleRouteVisibility(route.id)
                      }}
                      className="ml-2 p-1 hover:bg-gray-200 rounded"
                      title={isVisible ? '隐藏线路' : '显示线路'}
                      aria-pressed={isVisible}
                    >
                      {isVisible ? (
                        <Eye className="w-5 h-5 text-primary-600" />
                      ) : (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* 统计信息 */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-sm text-gray-600">
          <p>
            共 <span className="font-bold text-primary-600">{routes.length}</span> 条线路
          </p>
          {searchText && (
            <p className="mt-1">
              找到 <span className="font-bold">{filteredRoutes.length}</span> 条匹配结果
            </p>
          )}
        </div>
      </div>
    </aside>
  )
}
