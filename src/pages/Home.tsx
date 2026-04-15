import { useState } from "react"
import toast from "react-hot-toast";
import { API_URL } from '../config/Api'
import Carousel from "../components/Carousel.js";

export default function Home() {
   const [originalUrl, setOriginalUrl] = useState("");
   const [shortedUrl, setShortedUrl] = useState("");
   const [shortCode, setShortCode] = useState("");
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");

   const handleSend = async (e: any) => {
      e.preventDefault();
      setLoading(true);
      setError("");
      setShortedUrl("");

      try {
         const response = await fetch(`${API_URL}shorten`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({ originalURL: originalUrl })
         })

         const data = await response.json();

         if (!response.ok) {
            throw new Error(data.message || 'Hubo un error al acortar el enlace');
         }

         setShortedUrl(`${window.location.origin}/${data.data.shortCode}`)
         setShortCode(data.data.shortCode)
      } catch (error) {
         setError((error as any).message);
      } finally {
         setLoading(false);
      }
   }

   const copyToClipboard = () => {
      navigator.clipboard.writeText(shortedUrl);
      toast.success("¡Enlace copiado!")
   };

   const copyCodeToClipboard = () => {
      navigator.clipboard.writeText(shortCode);
      toast.success("¡Código copiado!");
   }

   return (
      <div className="max-w-4xl mx-auto mt-20 text-center px-4">
         <div className="flex flex-wrap items-baseline justify-center gap-3 mb-10 font-sans tracking-tighter">
            <h1 className="text-5xl sm:text-6xl font-extrabold text-blue-500">
               <span className="text-black dark:text-white">Short</span> URL
            </h1>

            <div className="flex items-baseline gap-1.5">
               <span className="text-xl sm:text-2xl font-semibold text-gray-500 dark:text-gray-400">
                  by
               </span>
               <span className="text-2xl sm:text-3xl font-bold">
                  <span className="text-blue-500">Carlos <span className="text-black dark:text-white">Garcia</span></span>
               </span>
            </div>
         </div>

         <form
            onSubmit={handleSend}
            className="flex flex-col mt-8"
         >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <input
                  type="url"
                  placeholder="Pega aquí tu URL"
                  required
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  className="w-full sm:w-2/3 p-4 rounded-lg border dark:border-gray-700 dark:bg-gray-800 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
               />
               <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-4 rounded-lg font-semibold bg-blue-600 text-white transition-all hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
               >
                  {loading ? 'Acortando...' : 'Acortar'}
               </button>
            </div>
         </form>

         {error && (
            <p className="text-red-400 mt-6 font-medium">
               {error}
            </p>
         )}

         {shortedUrl && (
            <div className="mt-10 p-8 border-2 border-dashed border-green-400 dark:border-green-500 rounded-xl bg-green-50 dark:bg-gray-800/50 backdrop-blur-sm transition-colors duration-300">
               <h3 className="text-xl font-bold mb-4 text-green-700 dark:text-green-400">
                  ¡Tu URL está lista!
               </h3>
               <a
                  href={shortedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors break-all"
               >
                  {shortedUrl}
               </a>
               <br />

               <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
                  {/* Botón 1: Copiar URL */}
                  <button
                     onClick={copyToClipboard}
                     className="w-full sm:w-auto px-6 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg transition-colors font-medium flex justify-center items-center gap-2 shadow-sm"
                  >
                     <span>📋</span> Copiar URL
                  </button>

                  {/* Botón 2: Copiar Código */}
                  <button
                     onClick={copyCodeToClipboard}
                     className="w-full sm:w-auto px-6 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg transition-colors font-medium flex justify-center items-center gap-2 shadow-sm"
                     title="Copiar código corto"
                  >
                     <span>#️⃣</span> Copiar Código
                  </button>
               </div>
            </div>
         )}

         <Carousel />

      </div>

   )

}