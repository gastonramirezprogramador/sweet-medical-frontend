"use client";

import { Button } from "@heroui/react/button";
import { Input } from "@heroui/react/input";
import { FaFilter } from "react-icons/fa";

export function FilterPanel({
    show,
    catalogs,
    filters,
    updateFilter,
    resetFilters,
    onApply,
}) {
    const getTodayString = () => {
        const date = new Date();
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const yyyy = date.getFullYear();
        return `${yyyy}-${mm}-${dd}`;
    };
    const minDate = getTodayString();

    return (
        <aside
            className={`
			w-full md:w-[280px] lg:w-[320px] bg-white p-6 rounded-2xl border border-slate-100 shadow-sm shrink-0 md:sticky md:top-20 z-20
			${show ? "block" : "hidden md:block"}
		`}
        >
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <FaFilter
                        className="text-blue-500"
                        size={14}
                        aria-hidden="true"
                    />{" "}
                    Filtros de Búsqueda
                </h2>
                <Button
                    size="sm"
                    variant="light"
                    color="danger"
                    onClick={resetFilters}
                    className="font-semibold text-xs px-2 min-w-0"
                >
                    Limpiar todo
                </Button>
            </div>

            <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="specialty-select"
                        className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1"
                    >
                        Especialidad
                    </label>
                    <select
                        id="specialty-select"
                        value={filters.specialtyId}
                        onChange={(e) =>
                            updateFilter("specialtyId", e.target.value)
                        }
                        className="w-full bg-slate-50 hover:bg-slate-100/75 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-700 outline-none transition-all cursor-pointer"
                    >
                        <option value="">Seleccione Especialidad</option>
                        {catalogs.specialties.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="procedure-select"
                        className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1"
                    >
                        Práctica / Estudio
                    </label>
                    <select
                        id="procedure-select"
                        value={filters.procedureId}
                        onChange={(e) =>
                            updateFilter("procedureId", e.target.value)
                        }
                        className="w-full bg-slate-50 hover:bg-slate-100/75 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-700 outline-none transition-all cursor-pointer"
                    >
                        <option value="">Seleccione Práctica</option>
                        {catalogs.procedures.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="location-select"
                        className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1"
                    >
                        Centro Médico / Sede
                    </label>
                    <select
                        id="location-select"
                        value={filters.locationId}
                        onChange={(e) =>
                            updateFilter("locationId", e.target.value)
                        }
                        className="w-full bg-slate-50 hover:bg-slate-100/75 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-700 outline-none transition-all cursor-pointer"
                    >
                        <option value="">Todas las sedes</option>
                        {catalogs.locations.map((l) => (
                            <option key={l.id} value={l.id}>
                                {l.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="doctor-select"
                        className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1"
                    >
                        Profesional
                    </label>
                    <select
                        id="doctor-select"
                        value={filters.doctorId}
                        onChange={(e) =>
                            updateFilter("doctorId", e.target.value)
                        }
                        className="w-full bg-slate-50 hover:bg-slate-100/75 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-700 outline-none transition-all cursor-pointer"
                    >
                        <option value="">Todos los profesionales</option>
                        {catalogs.doctors.map((d) => (
                            <option key={d.id} value={d.id}>
                                {d.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Input
                        type="date"
                        label="Desde"
                        value={filters.from}
                        onChange={(e) => updateFilter("from", e.target.value)}
                        variant="flat"
                        radius="xl"
                        min={minDate}
                    />
                    <Input
                        type="date"
                        label="Hasta"
                        value={filters.to}
                        onChange={(e) => updateFilter("to", e.target.value)}
                        variant="flat"
                        radius="xl"
                        min={filters.from || minDate}
                    />
                </div>
            </div>

            <Button
                color="primary"
                className="w-full mt-6 md:hidden font-semibold"
                onClick={onApply}
                radius="xl"
            >
                Aplicar Filtros
            </Button>
        </aside>
    );
}
