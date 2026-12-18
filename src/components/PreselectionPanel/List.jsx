import { AppointmentCard } from "@/components/AppointmentCard";

export const PreselectionList = ({ appointments, onRemove }) => {
    if (appointments.length === 0) {
        return (
            <div className="text-center py-20 text-slate-400 text-sm">
                No tenés turnos preseleccionados todavía.
            </div>
        );
    }

    return (
        <>
            {appointments.map((appointment) => (
                <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    onRemove={onRemove}
                />
            ))}
        </>
    );
};