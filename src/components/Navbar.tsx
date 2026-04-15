import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
   const ubication = useLocation();

   const [isDarkMode, setIsDarkMode] = useState(() => {
      return localStorage.getItem('theme') !== 'light';
   });

   useEffect(() => {
      const html = document.documentElement;
      if (isDarkMode) {
         html.classList.add('dark');
         localStorage.setItem('theme', 'dark');
      } else {
         html.classList.remove('dark');
         localStorage.setItem('theme', 'light');
      }
   }, [isDarkMode]);

   const idleStyle = "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium";
   const activeStyle = "text-blue-600 dark:text-blue-400 font-bold border-b-2 border-blue-600 dark:border-blue-500 pb-1";

   return (
      <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-4 shadow-sm shadow-gray-200/20 dark:shadow-gray-900/20 transition-colors duration-300">
         <div className="max-w-5xl mx-auto flex justify-between items-center px-4">
            
            <Link to="/" className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tighter">
               Short<span className="text-blue-500">URL</span>
            </Link>

            <div className="flex items-center gap-6">
               <Link 
                  to="/" 
                  className={ubication.pathname === '/' ? activeStyle : idleStyle}
               >
                  Acortar
               </Link>
               <Link 
                  to="/manage" 
                  className={ubication.pathname === '/manage' ? activeStyle : idleStyle}
               >
                  Gestionar
               </Link>

               <div className="w-px h-6 bg-gray-300 dark:bg-gray-700"></div>

               <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-800 transition-colors"
                  title={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
               >
                  {isDarkMode ? (
                     /* Ícono de Sol */
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
                     </svg>
                  ) : (
                     /* Ícono de Luna */
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                     </svg>
                  )}
               </button>
            </div>
            
         </div>
      </nav>
   )
}