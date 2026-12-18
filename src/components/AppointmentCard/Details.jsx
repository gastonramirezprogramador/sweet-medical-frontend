"use client";

import {
    FaUserMd,
    FaCalendarDay,
    FaClock,
    FaMapMarkerAlt,
    FaDollarSign,
} from "react-icons/fa";

export function AppointmentCardDetails({
    professional,
    specialty,
    date,
    time,
    location,
    cost,
}) {
    return (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            {/* Encabezado: profesional y especialidad */}
            <div className="flex items-center gap-3 col-span-1 md:col-span-2 border-b border-slate-200/60 pb-2">
                {/* Contenedor del ícono animado que cambia a azul sólido al hacer hover en la tarjeta */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-bold bg-indigo-100 text-indigo-700 transition-all group-hover:bg-indigo-600 group-hover:text-white shrink-0">
                    <FaUserMd size={16} aria-hidden="true" />
                </div>
                <div>
                    <h3 className="text-base font-bold text-slate-950 leading-tight">
                        {professional}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mt-0.5">
                        {specialty}
                    </p>
                </div>
            </div>

            {/* Bloque 1: fecha y hora */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <FaCalendarDay
                        className="text-slate-400 shrink-0"
                        size={13}
                        aria-hidden="true"
                    />
                    <span>{date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <FaClock
                        className="text-slate-400 shrink-0"
                        size={13}
                        aria-hidden="true"
                    />
                    <span>{time.includes("hs") ? time : `${time} hs`}</span>
                </div>
            </div>

            {/* Bloque 2: sede y costo */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <FaMapMarkerAlt
                        className="text-slate-400 shrink-0"
                        size={13}
                        aria-hidden="true"
                    />
                    <span className="truncate">{location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                    <div className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <FaDollarSign size={11} aria-hidden="true" />
                    </div>
                    <span>
                        Costo estimado:{" "}
                        <strong className="text-emerald-700">${cost}</strong>
                    </span>
                </div>
            </div>
        </div>
    );
}
