import { setDrawerOpen } from "@/store/preselectionSlice";
import { Button } from "@heroui/react";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useCurrentPatient } from "@/hooks/useCurrentActor";

export const CalendarSelection = () => {
    const dispatch = useDispatch();
    const badgeCount = useSelector((state) => state.preselection.preselectedAppointments.length);
    const currentPatientQuery = useCurrentPatient();
    const isPatient = Boolean(currentPatientQuery.data?.patientId);

    if (!isPatient) return null;

    return (
        <Button
            isIconOnly
            variant="light"
            className="text-slate-400 hover:text-blue-600 transition-colors relative"
            radius="xl"
            aria-label="Mis Turnos Preseleccionados"
            onPress={() => dispatch(setDrawerOpen(true))}
        >
            <FaShoppingCart size={18} aria-hidden="true" />

            {badgeCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center animate-appearance-in">
                    {badgeCount}
                </span>
            )}
        </Button>
    );
};
