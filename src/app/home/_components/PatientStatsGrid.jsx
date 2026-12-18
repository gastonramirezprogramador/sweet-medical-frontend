"use client";

import { useSelector } from "react-redux";
import { FaShoppingCart, FaBell } from "react-icons/fa";
import { StatCard } from "./StatCard";

export function PatientStatsGrid({ className = "grid-cols-1 sm:grid-cols-2" }) {
	const preselectedCount = useSelector((state) => state.preselection.preselectedAppointments.length);
	const unreadCount = useSelector((state) =>
		state.notifications.notifications.filter((n) => !n.isRead).length
	);

	return (
		<section className={`grid gap-4 ${className}`}>
			<StatCard
				label="Turnos preseleccionados"
				value={preselectedCount}
				icon={<FaShoppingCart size={18} aria-hidden="true" />}
				iconWrapperClassName="bg-blue-50 text-blue-600"
				hint={preselectedCount > 0 ? "Pendientes de confirmar" : "Tu carrito está vacío"}
				hintClassName="text-slate-400"
			/>

			<StatCard
				label="Notificaciones sin leer"
				value={unreadCount}
				valueClassName={unreadCount > 0 ? "text-amber-600" : ""}
				icon={<FaBell size={18} aria-hidden="true" />}
				iconWrapperClassName="bg-amber-50 text-amber-600"
				hint={unreadCount > 0 ? "Tenés novedades" : "Estás al día"}
				hintClassName="text-amber-500"
			/>
		</section>
	);
}
