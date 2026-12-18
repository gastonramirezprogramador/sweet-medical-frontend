"use client";

export const ContactIntro = () => {
    return (
        <div className="text-center mb-10 space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-900/60 text-blue-300 border border-blue-800">
                Contacto
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">¿Hablamos?</h2>
            <p className="text-slate-400">
                ¿Tenés dudas? Dejanos tu mensaje y un asesor te va a contactar.
            </p>
        </div>
    );
};
