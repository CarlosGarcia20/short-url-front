import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../config/Api"

export default function Redirector() {
    const { shortCode } = useParams();
    // const [error, setError] = useState("");

    useEffect(() => {
        const searchAndRedirect = async () => {
            try {
                const answer = await fetch(`${API_URL}shorten/${shortCode}`);
                const data = await answer.json();

                if (answer.ok) {
                    window.location.href = data.data.url;
                }
            } catch (error) {
                // setError('Ocurrió un error al redigir');
            }
        }


        searchAndRedirect();
    }, [shortCode]);

    return null;

    // return (
    //     <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
    //         {error ? (
    //             <div className="p-8 border-2 border-dashed border-red-500 rounded-xl bg-gray-800/50">
    //                 <h1 className="text-4xl font-bold text-red-400 mb-4">Ups /h1>
    //                 <p className="text-xl text-gray-300">{error}</p>
    //                 <a
    //                     href="/"
    //                     className="mt-6 inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
    //                 >
    //                     Volver al inicio
    //                 </a>
    //             </div>
    //         ) : (
    //             <div>
    //                 <h1 className="text-3xl font-bold text-blue-400 animate-pulse">
    //                     Redirigiendo...
    //                 </h1>
    //                 <p className="mt-4 text-gray-400 font-medium">Preparando tu destino</p>
    //             </div>
    //         )}
    //     </div>
    // );
}