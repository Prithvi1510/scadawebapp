import { useParams } from "react-router-dom"
import { sites } from "../../sites"
import NavBar from "../components/NavBar/NavBar"


const SiteDetailPage = () => {
  const { id } = useParams()
  const site = sites.find(s => s.id === Number(id))

  if (!site) {
    return <div className="pt-12 px-4">Site not found</div>
  }

  return (
    <>
      <NavBar
        siteName="Pancham Nagar"
        numberOfSites={sites.length}
        numberOfOnlineSites={sites.filter(site => site.status !== "fault").length}
      />

      {/* PAGE CONTENT */}
      <main className="pt-12 px-6 flex flex-col items-start justify-start">
        <h1 className="text-3xl font-bold mb-2">{site.name}</h1>
        <p className="text-sm mb-1">Status: {site.status}</p>
        <p className="text-sm">Inlet: {site.inletStatus}</p>
      </main>
    </>
  )
}


export default SiteDetailPage
