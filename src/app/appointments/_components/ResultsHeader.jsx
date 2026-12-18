"use client";

import { Button } from "@heroui/react/button";
import { FaFilter } from "react-icons/fa";

export function ResultsHeader({
    slots,
    pagination,
    showMobileFilters,
    onToggleMobileFilters,
    sort,
    onSortChange,
}) {
    const totalPages = pagination ? Math.max(1, Math.ceil(pagination.total / (pagination.limit || slots.length || 1))) : 1;
    const currentPage = pagination?.page ?? 1;

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                    variant="flat"
                    color="primary"
                    className="md:hidden font-medium"
                    onClick={onToggleMobileFilters}
                    radius="xl"
                >
                    <FaFilter aria-hidden="true" />
                    Filtros
                </Button>

                <div className="text-sm font-semibold text-slate-600">
                    {slots.length === 0
                        ? "No hay turnos"
                        : `${pagination?.total || slots.length} turnos disponibles`}
                    {slots.length > 0 && (
                        <span className="ml-2 text-slate-400">
                            Página {currentPage} de {totalPages}
                        </span>
                    )}
                </div>
            </div>

            {/* Ordenamiento */}
            <div className="w-full sm:w-[240px] shrink-0">
                <select
                    aria-label="Ordenar por"
                    value={sort}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="w-full bg-slate-50 hover:bg-slate-100/75 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-700 outline-none transition-all cursor-pointer"
                >
                    <option value="date_asc">Fecha (más cercanos)</option>
                    <option value="date_desc">Fecha (más lejanos)</option>
                    <option value="cost_asc">Costo (menor a mayor)</option>
                    <option value="cost_desc">Costo (mayor a menor)</option>
                </select>
            </div>
        </div>
    );
}
