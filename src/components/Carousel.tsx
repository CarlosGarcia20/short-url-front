const tarjetasDatos = [
    {
        titulo: "Súper Fácil",
        descripcion: "Pega tu enlace largo y obtén tu URL acortada al instante. Sin registros, sin complicaciones.",
        colorFondo: "bg-blue-100 dark:bg-blue-500/10",
        colorTexto: "text-blue-600 dark:text-blue-400",
        icono: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" /></svg>
    },
    {
        titulo: "Cualquier Tamaño",
        descripcion: "No importa qué tan inmenso sea el link original, nuestro sistema siempre te devuelve un código limpio.",
        colorFondo: "bg-teal-100 dark:bg-teal-500/10",
        colorTexto: "text-teal-600 dark:text-teal-400",
        icono: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
    },
    {
        titulo: "Mide el Impacto",
        descripcion: "Llevamos el conteo de cada clic. Mantén el control total de cuántas veces visitan tus enlaces.",
        colorFondo: "bg-violet-100 dark:bg-violet-500/10",
        colorTexto: "text-violet-600 dark:text-violet-400",
        icono: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>
    },
    {
        titulo: "Actualizable",
        descripcion: "¿Te equivocaste de destino? No hay bronca. Puedes modificar la URL original sin tener que cambiar tu código corto.",
        colorFondo: "bg-yellow-100 dark:bg-yellow-500/10",
        colorTexto: "text-yellow-600 dark:text-yellow-400",
        icono: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
    },
    {
        titulo: "Control Total",
        descripcion: "Si un enlace ya no es útil o quieres que deje de funcionar, puedes eliminarlo para siempre de nuestros servidores.",
        colorFondo: "bg-red-100 dark:bg-red-500/10",
        colorTexto: "text-red-600 dark:text-red-400",
        icono: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
    }
];

export default function Carousel() {
    return (
        <div className="mt-20 max-w-6xl mx-auto px-4 pb-20 overflow-hidden relative">

            <div className="absolute top-0 bottom-0 left-0 w-20 bg-linear-to-r from-white dark:from-gray-900 to-transparent z-10"></div>
            <div className="absolute top-0 bottom-0 right-0 w-20 bg-linear-to-l from-white dark:from-gray-900 to-transparent z-10"></div>

            <div className="flex w-max group gap-8">

                <div className="flex gap-8 animate-infinite-scroll group-hover:[animation-play-state:paused]">
                    {tarjetasDatos.map((tarjeta, index) => (
                        <div key={`set1-${index}`} className="w-[350px] shrink-0 flex flex-col items-center p-8 rounded-2xl bg-gray-100 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-800/80 transition-colors duration-300">
                            <div className={`p-4 rounded-full mb-6 ${tarjeta.colorFondo} ${tarjeta.colorTexto}`}>
                                {tarjeta.icono}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{tarjeta.titulo}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                                {tarjeta.descripcion}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex gap-8 animate-infinite-scroll group-hover:[animation-play-state:paused]" aria-hidden="true">
                    {tarjetasDatos.map((tarjeta, index) => (
                        <div key={`set2-${index}`} className="w-[350px] shrink-0 flex flex-col items-center p-8 rounded-2xl bg-gray-100 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-800/80 transition-colors duration-300">
                            <div className={`p-4 rounded-full mb-6 ${tarjeta.colorFondo} ${tarjeta.colorTexto}`}>
                                {tarjeta.icono}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{tarjeta.titulo}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                                {tarjeta.descripcion}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}