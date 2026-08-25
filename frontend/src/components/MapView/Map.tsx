'use client'

import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet'
import { useQuery } from '@tanstack/react-query'
import { getAllRoutes } from '@/lib/api'
import { useMapStore } from '@/store/mapStore'
import L from 'leaflet'
import { useEffect } from 'react'

// 修复 Leaflet 默认图标问题
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function MapController() {
  const map = useMap()
  const { mapView } = useMapStore()

  useEffect(() => {
    map.setView(mapView.center, mapView.zoom)
  }, [map, mapView])

  return null
}

export default function Map() {
  const { mapView, selectedRoute, hiddenRoutes, setSelectedRoute } = useMapStore()
  
  const { data: routes = [], isLoading, isError } = useQuery({
    queryKey: ['routes'],
    queryFn: getAllRoutes,
  })

  const displayRoutes = routes.filter((route) => !hiddenRoutes.includes(route.id))

  return (
    <MapContainer
      center={mapView.center}
      zoom={mapView.zoom}
      className="h-full w-full"
      zoomControl={true}
    >
      <MapController />
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 渲染公交线路 */}
      {displayRoutes.map((route) => {
        const positions = route.stops.map((stop) => [
          stop.latitude,
          stop.longitude,
        ]) as [number, number][]

        return (
          <Polyline
            key={route.id}
            positions={positions}
            pathOptions={{
              color: route.color,
              weight: selectedRoute?.id === route.id ? 6 : 4,
              opacity: selectedRoute?.id === route.id ? 1 : 0.7,
            }}
            eventHandlers={{
              click: () => setSelectedRoute(route),
            }}
          />
        )
      })}

      {/* 渲染站点标记 */}
      {selectedRoute?.stops.map((stop) => (
        <Marker key={stop.id} position={[stop.latitude, stop.longitude]}>
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-lg mb-1">{stop.name}</h3>
              {stop.description && (
                <p className="text-sm text-gray-600">{stop.description}</p>
              )}
              <div className="mt-2 text-xs text-gray-500">
                <p>线路: {selectedRoute.routeNumber}</p>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {isLoading && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-lg shadow-lg z-[1000]">
          <p className="text-sm">加载线路数据中...</p>
        </div>
      )}

      {isError && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-50 text-red-700 px-4 py-2 rounded-lg shadow-lg z-[1000]">
          <p className="text-sm">线路数据加载失败，请稍后重试。</p>
        </div>
      )}
    </MapContainer>
  )
}
