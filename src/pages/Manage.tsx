import { useState } from "react";
import toast from 'react-hot-toast';
import { API_URL } from "../config/Api"
import alertDialog from "../components/Swal.js";

export default function Manage() {
   const [code, setCode] = useState("");
   const [data, setData] = useState<any>(null);
   const [loading, setLoading] = useState(false);

   const [editing, setEditing] = useState(false);
   const [newUrl, setNewUrl] = useState("");

   const searchCode = async (e: any) => {
      e.preventDefault();
      setLoading(true);
      setData(null);
      setEditing(false);

      try {
         const res = await fetch(`${API_URL}shorten/${code}/stats`);
         const data = await res.json();

         if (!res.ok) {
            throw new Error(data.message || 'Error al obtener los datos');
         }

         toast.success("Datos obtenidos");
         setData(data.data);
         setCode(data.data.shortCode);
      } catch (e) {
         toast.error((e as any).message);
      } finally {
         setLoading(false);
      }
   }

   const updateUrl = async (e: any) => {
      e.preventDefault();
      try {
         const res = await fetch(`${API_URL}shorten/${code}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ newUrl: newUrl })
         });
         const info = await res.json();
         
         if (!res.ok) throw new Error(info.message || 'Error al actualizar');

         setData((oldData: any) => ({
            ...oldData,
            originalUrl: newUrl 
         }));
         setEditing(false);
         toast.success(info.message);

      } catch (error) {
         toast.error((error as any).message);
      }
   }

   const deleteUrl = async () => {
      const alert = await alertDialog("¿Está seguro de eliminar el URL?");

      if (alert.isConfirmed) {
         try {
            const response = await fetch(`${API_URL}shorten/${code}`, {
               method: 'DELETE',
            });

            if (!response.ok) {
               let errorMessage = 'Ocurrió un error al eliminar';

               try {
                  const errorData = await response.json();
                  errorMessage = errorData.message || errorMessage;
               } catch (e) {
               
               }
               throw new Error(errorMessage);
            }

            toast.success("Enlace eliminado exitosamente");
            setData(null);
            
         } catch (error) {
            toast.error((error as any).message);
         }
      }
   }

   return (
      <div className="max-w-3xl mx-auto mt-16 text-center px-4 pb-20">
         <h1 className="text-4xl font-bold darK:text-gray-100 mb-4">
            Gestión de Enlaces
         </h1>
         <p className="text-gray-600 dark:text-gray-400 mb-8">
            Ingresa tu código para ver estadísticas, editar el destino o eliminarlo.
         </p>

         <form onSubmit={searchCode} className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <input
               type="text"
               placeholder="Ej. Ab3x9K"
               value={code}
               onChange={(e) => setCode(e.target.value)}
               required
               className="w-full sm:w-1/2 p-4 rounded-lg border border-gray-700 dark:bg-gray-800 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
               type="submit"
               disabled={loading}
               className="px-8 py-4 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-all disabled:opacity-50 cursor-pointer"
            >
               {loading ? 'Buscando...' : 'Buscar'}
            </button>
         </form>

         {data && (
            <div className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-left backdrop-blur-sm transition-colors duration-300 shadow-sm dark:shadow-none">

               <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 dark:border-gray-700 pb-6 mb-6 transition-colors duration-300">
                  <div>
                     <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 transition-colors">
                           {window.location.host}/{data.shortCode}
                        </h2>
                        {/* Botón de copiar */}
                        <button 
                           onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/${data.shortCode}`);
                              toast.success('¡Copiado al portapapeles!');
                           }}
                           className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-900 hover:bg-gray-200 dark:hover:text-white dark:hover:bg-gray-700 transition-all cursor-pointer"
                           title="Copiar enlace"
                        >
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                           </svg>
                        </button>
                     </div>

                     <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Creado el: {new Date(data.createdAt).toLocaleDateString()}
                     </p>
                  </div>

                  {/* Contador de clics */}
                  <div className="mt-4 md:mt-0 flex flex-col items-center bg-gray-50 dark:bg-gray-900 px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors duration-300">
                     <span className="text-3xl font-extrabold text-green-600 dark:text-green-400">
                        {data.accessCount || 0}
                     </span>
                     <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Clics totales</span>
                  </div>
               </div>

               <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                     URL de Destino:
                  </h3>

                  {!editing ? (
                     <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-transparent p-4 rounded-lg transition-colors duration-300">
                        <a href={data.originalUrl} target="_blank" rel="noreferrer" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 break-all transition-colors pr-4 font-medium">
                           {data.originalUrl}
                        </a>

                        <div className="flex items-center gap-2">
                           <button 
                              onClick={() => setEditing(true)} 
                              title="Editar"
                              className="p-2.5 bg-yellow-100 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-500/20 hover:text-yellow-700 dark:hover:text-yellow-300 transition-all duration-300 cursor-pointer"
                           >
                              <svg 
                                 xmlns="http://www.w3.org/2000/svg" 
                                 width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                                 strokeWidth="2" strokeLinecap="round" 
                                 strokeLinejoin="round"
                              >
                                 <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                              </svg>
                           </button>
                           <button 
                              onClick={deleteUrl} 
                              title="Eliminar enlace"
                              className="p-2.5 bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-500/20 hover:text-red-700 dark:hover:text-red-300 transition-all duration-300 cursor-pointer"
                           >
                              <svg 
                                 xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" 
                                 fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                              >
                                 <path d="M3 6h18" />
                                 <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                 <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                              </svg>
                           </button>
                        </div>

                     </div>
                  ) : (
                     <form onSubmit={updateUrl} className="flex flex-col sm:flex-row gap-2">
                        <input
                           type="url"
                           value={newUrl}
                           onChange={(e) => setNewUrl(e.target.value)}
                           required
                           className="flex-1 p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors duration-300 shadow-sm dark:shadow-none"
                        />
                        <div className="flex gap-2">
                           <button 
                              type="submit" 
                              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors cursor-pointer shadow-sm"
                           >
                              Guardar
                           </button>
                           <button 
                              type="button" 
                              onClick={() => setEditing(false)} 
                              className="px-4 py-2 bg-gray-200 dark:bg-red-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-red-800 rounded-lg font-medium transition-colors cursor-pointer shadow-sm"
                           >
                              Cancelar
                           </button>
                        </div>
                     </form>
                  )}
               </div>
            </div>
         )}
      </div>
   );
}