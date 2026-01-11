import '@/styles/globals.css'
import 'leaflet/dist/leaflet.css'
import MapView from '@/components/MapView'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative">
          <MapView />
        </main>
      </div>
    </div>
  )
}
