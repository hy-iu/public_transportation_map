'use client'

import { Bus } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Bus className="w-8 h-8 text-primary-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">公交线网地图</h1>
            <p className="text-sm text-gray-600">可视化公交线路网络系统</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-xs text-gray-500">实时数据更新</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date().toLocaleString('zh-CN')}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
