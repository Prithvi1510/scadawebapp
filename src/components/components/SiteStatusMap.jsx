import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  ZoomControl
} from "react-leaflet"
import "leaflet/dist/leaflet.css"


import { useNavigate } from "react-router-dom"


const statusColor = (status) => {
  switch (status) {
    case "pass":
    case "running":
      return "text-green-600"
    case "fail":
    case "fault":
      return "text-red-600"
    case "warning":
      return "text-yellow-500"
    default:
      return "text-gray-500"
  }
}


const getColor = (status) => {
  switch (status) {
    case "running": return "#2ecc71"
    case "warning": return "#f39c12"
    case "fault": return "#e74c3c"
    case "offline": return "#7f8c8d"
    default: return "#3498db"
  }
}

const SiteStatusMap = ({ sites }) => {
   const navigate = useNavigate()

  return (
    <MapContainer
      center={[21.61, 71.25]}
      zoom={10}
      className="h-full w-full"
      zoomControl={false}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <ZoomControl position="bottomright" />

      {sites.map(site => (
        <CircleMarker
          key={site.id}
          center={[site.lat, site.lng]}
          radius={8}
          pathOptions={{
            color: "#000",
            weight: 1,
            fillColor: getColor(site.status),
            fillOpacity: 0.85
          }}
        >
        <Popup>
            <div className="w-72 rounded-lg">
                {/* HEADER */}
                <div className="border-b px-3 py-2 text-sm font-semibold cursor-pointer" 
                onClick={() => navigate(`/site/${site.id}`)} >
                {site.name}
                </div>

                {/* ROW 1: Status + Inlet */}
                <div className="grid grid-cols-[70%_30%] border-b px-3 py-2 text-sm">
                <div>
                    <div className={`font-medium ${statusColor(site.status)}`}>
                    {site.status}
                    </div>
                </div>

                <div className="text-right">
                    <div className="text-muted-foreground">Inlet</div>
                    <div className={`font-medium ${statusColor(site.inletStatus)}`}>
                    {site.inletStatus}
                    </div>
                </div>
                </div>

                {/* ROW 2: OUTLETS AS COLUMNS */}
                <div className="grid auto-cols-fr grid-flow-col gap-3 px-3 py-2 text-sm">
                {site?.outlets.map((outlet, idx) => (
                    <div
                    key={idx}
                    className="flex flex-col items-center rounded-md border px-2 py-1"
                    >
                    <span className="text-xs text-muted-foreground">
                        {outlet.name}
                    </span>
                    <span className={`font-medium ${statusColor(outlet.status)}`}>
                        {outlet.status}
                    </span>
                    </div>
                ))}
                </div>
            </div>
            </Popup>

        </CircleMarker>
      ))}
    </MapContainer>
  )
}

export default SiteStatusMap
