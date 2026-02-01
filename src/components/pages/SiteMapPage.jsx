import SiteStatusMap from "../components/SiteStatusMap"
import NavBar from "../components/NavBar/NavBar"
import { sites } from "../../sites"

const SiteMapPage = () => {


  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden">
      <NavBar
        siteName="Pancham Nagar"
        numberOfSites={sites.length}
        numberOfOnlineSites={sites.filter(site => site.status !== "fault").length}
        />
        

      {/* Map fills remaining space */}
      <div className="relative flex-1">
        <SiteStatusMap sites={sites} />
      </div>
    </div>
  )
}

export default SiteMapPage
