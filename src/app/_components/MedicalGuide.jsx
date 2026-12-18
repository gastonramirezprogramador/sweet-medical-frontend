const specialties = [
    "Clínica Médica",
    "Pediatría",
    "Cardiología",
    "Dermatología",
    "Traumatología",
    "Ginecología",
];

export function MedicalGuide() {
    return (
        <section id="cartilla" className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Encabezado */}
                <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        Cartilla Médica
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                        Especialidades y Prácticas Médicas
                    </h2>
                    <p className="text-slate-600">
                        Conocé las áreas de atención disponibles en nuestro centro médico.
                    </p>
                </div>

                {/* Listado generado desde el array */}
                <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-3">
                    {specialties.map((spec) => (
                        <span 
                            key={spec}
                            className="px-4 py-2 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 shadow-sm"
                        >
                            {spec}
                        </span>
                    ))}
                </div>

            </div>
        </section>
    );
}