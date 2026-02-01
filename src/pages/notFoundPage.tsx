import { Link } from "react-router-dom" 
import Navbar from "@/components/components/NavBar/NavBar";

export default function NotFoundPage () { 
    return( 
      <>
      <Navbar /> 
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-lg mb-6">Oops! The page you're looking for doesn’t exist.</p>
      <Link to="/" className="text-blue-500 hover:underline">Go Back Home</Link>
    </div>
    </>
    )
}