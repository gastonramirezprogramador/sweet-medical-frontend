"use client";

import { AppointmentListItem } from "./AppointmentListItem";
import { EmptyResults } from "./EmptyResults";

export function AppointmentsList({
    appointments,
    getStatusConfig,
    onViewDetails,
}) {
	if(appointments.length === 0){
		return <EmptyResults />
	}

    return appointments.map((appointment) => (
        <AppointmentListItem
            key={appointment.id}
            appointment={appointment}
            statusConfig={getStatusConfig(appointment.status)}
            onViewDetails={() => onViewDetails(appointment.id)}
        />
    ));
}
