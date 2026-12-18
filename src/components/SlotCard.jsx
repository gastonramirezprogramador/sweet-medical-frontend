"use client";

import { Card, CardHeader, CardContent, CardFooter } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Chip } from "@heroui/react/chip";
import { FaCalendarAlt, FaMapMarkerAlt, FaUserMd, FaChevronRight } from "react-icons/fa";
import { formatSlotDateParts } from "@/utils/dateFormatter";

const coverageStyles = {
	TOTAL: "bg-emerald-50 text-emerald-600 border border-emerald-100",
	PARCIAL: "bg-amber-50 text-amber-600 border border-amber-100",
	NO_CUBIERTA: "bg-red-50 text-red-600 border border-red-100"
};

/**
 * Módulo profundo de renderizado para un slot individual.
 */
export function SlotCard({ slot, onPreselect, isPreselected = false }) {
	const dateInfo = formatSlotDateParts(slot.startsAt);

	return (
		<Card 
			className="shadow-sm border border-slate-100 hover:border-blue-300 hover:shadow-md transition-all duration-300 bg-white group"
		>
			<CardHeader className="flex gap-4 p-5 pb-3">
				{/* Avatar Profesional */}
				<div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-100 to-cyan-50 flex items-center justify-center text-blue-600 font-bold shrink-0 shadow-sm">
					<FaUserMd size={24} aria-hidden="true" />
				</div>
				<div className="flex flex-col min-w-0">
					<h3 className="font-bold text-slate-800 text-base truncate group-hover:text-blue-600 transition-colors">
						{slot.doctor.name}
					</h3>
					<p className="text-xs text-slate-400 font-medium">
						Mat. {slot.doctor.tuition}
					</p>
				</div>
			</CardHeader>
			
			<hr className="border-t border-slate-100" />
			
			<CardContent className="p-5 space-y-4">
				{/* Detalle Práctica / Especialidad */}
				<div className="flex flex-col gap-1">
					<span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
						{slot.service.type === "procedure" ? "Práctica / Estudio" : "Especialidad"}
					</span>
					<span className="text-sm font-bold text-slate-700">{slot.service.name}</span>
				</div>

				{/* Fecha/Hora y Lugar */}
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
					<div className="flex items-center gap-2 text-slate-600">
						<FaCalendarAlt className="text-blue-500 shrink-0" size={14} aria-hidden="true" />
						<div className="flex flex-col min-w-0">
							<span className="text-xs font-bold text-slate-700 leading-tight">{dateInfo.dayLabel}</span>
							<span className="text-[10px] font-medium text-slate-400">{dateInfo.timeLabel}</span>
						</div>
					</div>
					<div className="flex items-center gap-2 text-slate-600 min-w-0 sm:border-l sm:border-slate-200 sm:pl-3">
						<FaMapMarkerAlt className="text-cyan-500 shrink-0" size={14} aria-hidden="true" />
						<div className="flex flex-col min-w-0">
							<span className="text-xs font-bold text-slate-700 leading-tight truncate">{slot.location.name}</span>
							<span className="text-[10px] font-medium text-slate-400 truncate">{slot.location.address}</span>
						</div>
					</div>
				</div>
			</CardContent>
			
			<hr className="border-t border-slate-100" />
			
			<CardFooter className="p-5 flex justify-between items-center bg-slate-50/20">
				<div className="flex flex-col">
					<span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Costo estimado</span>
					<span className="text-lg font-extrabold text-slate-800 leading-none">
						{slot.coverage.patientCost === 0 ? "Sin cargo" : `$${slot.coverage.patientCost.toLocaleString("es-AR")}`}
					</span>
					<Chip 
						size="sm" 
						className={`mt-1.5 text-[9px] font-bold px-1.5 ${coverageStyles[slot.coverage.level]}`}
						variant="flat"
					>
						{slot.coverage.level === "TOTAL" ? "Cubierto 100%" : slot.coverage.level === "PARCIAL" ? "Copago" : "No cubierto"}
					</Chip>
				</div>
				
                <div className="flex gap-2">
                    {/* Botón de Preselección */}
                    <Button
                        color={isPreselected ? "default" : "primary"}
                        size="sm"
                        radius="xl"
                        isDisabled={isPreselected}
                        disabled={isPreselected}
                        className={`font-bold shadow-sm transition-all group/btn ${isPreselected ? "bg-slate-200 text-slate-500 cursor-not-allowed" : "hover:shadow-md"}`}
                        onClick={() => {
                            if (!isPreselected) onPreselect(slot);
                        }}
                        endContent={!isPreselected && <FaChevronRight className="group-hover/btn:translate-x-0.5 transition-transform" size={10} aria-hidden="true" />}
                    >
                        {isPreselected ? "Ya preseleccionado" : "Preseleccionar"}
                    </Button>
				</div>
			</CardFooter>
		</Card>
	);
}
