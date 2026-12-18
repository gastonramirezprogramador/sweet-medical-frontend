"use client";

import { AppointmentListItem } from "./AppointmentListItem";

export function AppointmentsList({ appointments, getStatusConfig, onViewDetails }) {
  return appointments.map((appointment) => (
    <AppointmentListItem
      key={appointment.id}
      appointment={appointment}
      statusConfig={getStatusConfig(appointment.status)}
      onViewDetails={() => onViewDetails(appointment.id)}
    />
  ));
}
