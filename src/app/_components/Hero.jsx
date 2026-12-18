"use client";

import { FaShieldAlt, FaUserMd, FaCalendarCheck } from "react-icons/fa";

const trustItems = [
    { icon: <FaShieldAlt aria-hidden="true" className="text-blue-500" />, label: "Cobertura desde el primer día" },
    { icon: <FaUserMd aria-hidden="true" className="text-cyan-500" />, label: "+5.000 profesionales" },
    { icon: <FaCalendarCheck aria-hidden="true" className="text-emerald-500" />, label: "Turnos en línea 24/7" },
];

export const Hero = () => {
    return (
        <section className="relative overflow-hidden py-20 lg:py-32">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-12 left-1/4 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
                <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-30"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-6 max-w-4xl mx-auto">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        Tu salud, digital y simplificada
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        El seguro de salud que{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            se adapta a tu vida
                        </span>
                        .
                    </h1>

                    <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
                        Gestioná tus turnos, accedé a telemedicina las 24 horas y consultá tu cartilla médica
                        desde una única plataforma pensada para cuidarte a vos y a tu familia.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 pt-4 border-t border-slate-100">
                        {trustItems.map(({ icon, label }) => (
                            <div key={label} className="flex items-center gap-2 text-sm text-slate-500">
                                {icon}
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
