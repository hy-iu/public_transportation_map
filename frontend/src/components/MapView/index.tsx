'use client'

import dynamic from 'next/dynamic'
import { useMemo } from 'react'

// 动态导入地图组件以避免SSR问题
const DynamicMap = dynamic(() => import('./Map'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-600">加载地图中...</p>
      </div>
    </div>
  ),
})

export default function MapView() {
  return (
    <div className="w-full h-full">
      <DynamicMap />
    </div>
  )
}
