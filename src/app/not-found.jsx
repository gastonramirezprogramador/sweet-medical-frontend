import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
            <div className="text-center space-y-6 max-w-md">
                {/* Número 404 con contraste fijo */}
                <h1 className="text-6xl sm:text-9xl font-extrabold text-blue-900 opacity-20">
                    404
                </h1>

                {/* Mensaje */}
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900">
                        Página no encontrada
                    </h2>
                    <p className="text-slate-600">
                        Lo sentimos, no pudimos encontrar la página que estás
                        buscando.
                    </p>
                </div>

                {/* Acciones */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        href="/"
                        className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-[0_4px_0_rgb(30,58,138)] hover:bg-blue-700 hover:shadow-[0_2px_0_rgb(30,58,138)] hover:translate-y-[2px] transition-all"
                    >
                        Ir al inicio
                    </Link>
                </div>
            </div>
        </main>
    );
}
