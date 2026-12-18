"use client";

export const NavigationMenu = () => {
    return (
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a
                href="#cartilla"
                className="hover:text-blue-600 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
                Cartilla Médica
            </a>
            <a
                href="#beneficios"
                className="hover:text-blue-600 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
                Beneficios
            </a>
            <a
                href="#contacto"
                className="hover:text-blue-600 transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
                Contacto
            </a>
        </div>
    );
};
