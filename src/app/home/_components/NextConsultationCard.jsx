"use client";

import { Card, CardContent } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { FaCalendarAlt, FaClipboardList, FaArrowRight } from "react-icons/fa";
import { formatRelativeDayLabel, formatTimeDeterministic } from "@/utils/dateFormatter";

export function NextConsultationCard({ consultation, className = "", onViewAgenda, onViewDetails }) {
	if (!consultation) {
		return (
			<Card className={`border border-slate-100 shadow-sm bg-white ${className}`}>
				<CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
					<div className="flex items-center gap-4">
						<div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 shrink-0">
							<FaCalendarAlt aria-hidden="true" />
						</div>
						<div>
							<p className="font-bold text-slate-700">No hay consultas programadas</p>
							<p className="text-sm text-slate-400">No tenés turnos para las próximas horas.</p>
						</div>
					</div>

					<Button
						variant="flat"
						color="primary"
						radius="xl"
						className="font-semibold shrink-0"
						onPress={onViewAgenda}
					>
						<FaClipboardList aria-hidden="true" />
						Ver mi agenda
					</Button>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className={`border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white shadow-sm ${className}`}>
			<CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
				<div className="flex items-start gap-4">
					<div className="w-12 h-12 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0">
						<FaCalendarAlt aria-hidden="true" />
					</div>

					<div>
						<span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">
							Próxima consulta
						</span>

						<h3 className="font-bold text-slate-800 text-lg mt-1">{consultation.patientName}</h3>

						<p className="text-slate-500 text-sm font-medium">
							{formatRelativeDayLabel(consultation.date)}, {formatTimeDeterministic(consultation.date)} hs · {consultation.service}
						</p>
					</div>
				</div>

				<Button
					variant="flat"
					color="primary"
					radius="xl"
					className="font-semibold shrink-0"
					onPress={onViewDetails}
				>
					Ver detalle
					<FaArrowRight aria-hidden="true" size={12} />
				</Button>
			</CardContent>
		</Card>
	);
}
