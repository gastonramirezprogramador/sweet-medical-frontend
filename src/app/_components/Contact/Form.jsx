"use client";

import { useState } from "react";

export const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        const { id, value } = e.target;

        const fieldMap = {
            "contact-name": "name",
            "contact-email": "email",
            "contact-message": "message",
        };

        setFormData((prev) => ({
            ...prev,
            [fieldMap[id]]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const emailDestino = "info@sweetmedical.com.ar";
        const asunto = encodeURIComponent(
            "Consulta desde la Web - Cartilla Médica",
        );

        const cuerpo = encodeURIComponent(
            `Nombre: ${formData.name}\n` +
                `Email de contacto: ${formData.email}\n\n` +
                `Mensaje:\n${formData.message}`,
        );

        window.location.href = `mailto:${emailDestino}?subject=${asunto}&body=${cuerpo}`;
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="contact-name"
                        className="text-sm font-medium text-slate-300"
                    >
                        Nombre
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="contact-email"
                        className="text-sm font-medium text-slate-300"
                    >
                        Email
                    </label>
                    <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-slate-300"
                >
                    Mensaje
                </label>
                <textarea
                    id="contact-message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="¿En qué te podemos ayudar?"
                    rows={4}
                    className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                />
            </div>

            <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
            >
                Enviar Mensaje
            </button>
        </form>
    );
};
