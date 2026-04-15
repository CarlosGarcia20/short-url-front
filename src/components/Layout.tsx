import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";

export default function Layout() {
   return (
      <div className="min-h-screen bg-white/90 dark:bg-gray-900 text-black dark:text-white">
         <Navbar />
         <Toaster
            position="top-center"
            toastOptions={{
               style: {
                  background: '#1f2937',
                  color: '#fff',
                  border: '1px solid #374151',
               },
               success: {
                  iconTheme: {
                     primary: '#10b981',
                     secondary: '#fff',
                  },
               },
            }}
         />
         <main>
            <Outlet />
         </main>
      </div>
   )
}