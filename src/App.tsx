// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'


import { Routes, Route } from "react-router-dom";
import ProjectPage from "./pages/projectPage"
import NotFound from "./pages/notFoundPage"
import SiteMapPage from "./components/pages/SiteMapPage"
import SiteDetailPage from "./components/pages/SiteDetailPage";

// function App() {

//   return (
//     <div className= " bg-gray-100 width flex flex-col items-center justify-center gap-8">
//       <NetworkMap  imageSrc= {bitMap} nodes={nodes} />
//     </div>
//   )
// }

// export default App

function App(){ 
  return( 
    <Routes> 
      <Route path = '/' element= {<SiteMapPage  /> } /> 
      <Route path="/site/:id" element={<SiteDetailPage />} />
      <Route path =  '*' element = {<NotFound /> } /> 
    </Routes>
  )
}

export default App 