"use client";

import { Chip } from "@heroui/react/chip";
import { formatRelativeDayLabel, formatTimeDeterministic } from "@/utils/dateFormatter";

const STATUS_CONFIG = {
	confirmed: { color: "success", label: "Confirmado" },
	pending: { color: "warning", label: "Pendiente" },
};

export function PatientAppointmentRow({ appointment }) {
	const status = STATUS_CONFIG[appointment.status] ?? { color: "default", label: appointment.status };

	return (
		<div className="flex items-center justify-between gap-4">
			<div className="min-w-0">
				<p className="font-semibold text-slate-800 truncate">
					{appointment.doctorName} · {appointment.service}
				</p>
				<p className="text-sm text-slate-500">
					{formatRelativeDayLabel(appointment.date)}, {formatTimeDeterministic(appointment.date)} hs · {appointment.location}
				</p>
			</div>

			<Chip color={status.color} size="sm" variant="flat" className="shrink-0">
				{status.label}
			</Chip>
		</div>
	);
}
