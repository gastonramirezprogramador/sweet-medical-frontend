import { FaStethoscope } from "react-icons/fa";

const navLinks = [
    { href: "#cartilla", label: "Cartilla" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#contacto", label: "Contacto" },
];

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 text-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-xl text-blue-500">
                            <FaStethoscope aria-hidden="true" />
                        </span>
                        <span className="font-bold text-white text-base">Sweet Medical</span>
                    </div>

                    <nav aria-label="Pie de página">
                        <ul className="flex flex-wrap justify-center gap-6 list-none m-0 p-0">
                            {navLinks.map(({ href, label }) => (
                                <li key={href}>
                                    <a href={href} className="hover:text-white transition-colors">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className="text-slate-500 text-xs text-center sm:text-right">
                        © 2026 Sweet Medical. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};
