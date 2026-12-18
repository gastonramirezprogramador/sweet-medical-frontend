import { FeatureCard } from "./FeatureCard";
import { FaMobileAlt, FaVideo, FaHospital } from "react-icons/fa";

const benefits = [
    {
        icon: <FaMobileAlt aria-hidden="true" />,
        title: "Gestión 100% Digital",
        description: "Pedí recetas, autorizá estudios y reintegrá gastos desde la app o la web en minutos, sin moverte de tu casa.",
        color: "cyan",
    },
    {
        icon: <FaVideo aria-hidden="true" />,
        title: "Telemedicina 24/7",
        description: "Consultas médicas virtuales inmediatas con profesionales de guardia, cualquier día a cualquier hora.",
        color: "indigo",
    },
    {
        icon: <FaHospital aria-hidden="true" />,
        title: "Amplia Cartilla",
        description: "Acceso directo a los mejores sanatorios, clínicas y profesionales independientes del país.",
        color: "emerald",
    },
];

export const Benefits = () => {
    return (
        <section id="beneficios" className="py-20 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        Beneficios
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                        ¿Por qué elegir Sweet Medical?
                    </h2>
                    <p className="text-slate-600">
                        Diseñamos una experiencia médica sin fricciones, eliminando la burocracia
                        para que te enfoques en lo que realmente importa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {benefits.map((benefit, index) => (
                        <FeatureCard key={index} {...benefit} />
                    ))}
                </div>
            </div>
        </section>
    );
};
