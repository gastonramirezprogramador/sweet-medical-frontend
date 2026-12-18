import api from "@/services/api";
import { getAppointmentById, getPatientAppointments, cancelPatientAppointment, reservePatientAppointment } from "@/services/appointmentService";
import { getDoctorServices, addDoctorSpecialty, removeDoctorLocation } from "@/services/doctorService";
import { getLocations } from "@/services/catalogService";
import { getUserNotifications, markNotificationAsRead } from "@/services/notificationService";
import { getCurrentUser, resolveCurrentProfile } from "@/services/currentUserService";
import { createAvailability, deleteAvailability, getAvailabilities, updateAvailability } from "@/services/availabilityService";

jest.mock("@/services/api", () => ({
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
}));

describe("final integration services", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("lee usuario actual y resuelve paciente asociado", async () => {
        api.get.mockResolvedValueOnce({ data: { id: "u1", username: "ana" } });

        await expect(getCurrentUser()).resolves.toEqual({ id: "u1", username: "ana" });

        jest.clearAllMocks();
        api.get
            .mockResolvedValueOnce({ data: { id: "u1", username: "ana", patientId: "p1", doctorId: null } })
            .mockResolvedValueOnce({ data: { id: "p1", name: "Ana" } });

        await expect(resolveCurrentProfile()).resolves.toEqual({
            user: { id: "u1", username: "ana", patientId: "p1", doctorId: null },
            patient: { id: "p1", name: "Ana" },
            doctor: null,
        });
    });

    it("llama endpoints de turnos", async () => {
        api.get.mockResolvedValue({ data: [] });
        await getPatientAppointments("p1");
        expect(api.get).toHaveBeenCalledWith("/patients/p1/appointments");

        await getAppointmentById("a1");
        expect(api.get).toHaveBeenCalledWith("/appointments/a1");

        api.patch.mockResolvedValueOnce({ data: { data: { id: "a1" } } });
        await expect(cancelPatientAppointment({ patientId: "p1", appointmentId: "a1", reason: "No puedo" })).resolves.toEqual({ id: "a1" });
        expect(api.patch).toHaveBeenCalledWith("/patients/p1/appointments/a1/cancel", { reason: "No puedo" });

        api.post.mockResolvedValueOnce({ data: { data: { id: "new-a1" } } });
        await expect(reservePatientAppointment({
            patientId: "p1",
            reservation: {
                doctorId: "d1",
                procedureId: "proc1",
                availabilityId: "av1",
                locationId: "loc1",
                startsAt: "2026-06-10T10:00:00.000Z",
                costs: 1500,
            },
        })).resolves.toEqual({ id: "new-a1" });
        expect(api.post).toHaveBeenCalledWith("/patients/p1/appointments", {
            doctorId: "d1",
            patientId: "p1",
            procedureId: "proc1",
            availabilityId: "av1",
            locationId: "loc1",
            startsAt: "2026-06-10T10:00:00.000Z",
            costs: 1500,
        });

        api.post.mockResolvedValueOnce({ data: { data: { id: "new-a2" } } });
        await expect(reservePatientAppointment({
            patientId: "p1",
            reservation: {
                doctorId: "d1",
                specialtyId: "spec1",
                availabilityId: "av1",
                locationId: "loc1",
                startsAt: "2026-06-10T10:00:00.000Z",
                costs: 0,
            },
        })).resolves.toEqual({ id: "new-a2" });
        expect(api.post).toHaveBeenCalledWith("/patients/p1/appointments", {
            doctorId: "d1",
            patientId: "p1",
            specialtyId: "spec1",
            availabilityId: "av1",
            locationId: "loc1",
            startsAt: "2026-06-10T10:00:00.000Z",
        });
    });

    it("llama endpoints de servicios médicos", async () => {
        api.get.mockResolvedValueOnce({ data: { id: "d1" } });
        await getDoctorServices("d1");
        expect(api.get).toHaveBeenCalledWith("/doctors/d1/services");

        api.post.mockResolvedValueOnce({ data: { id: "d1" } });
        await addDoctorSpecialty({ doctorId: "d1", specialtyId: "s1" });
        expect(api.post).toHaveBeenCalledWith("/doctors/d1/specialties", { specialtyId: "s1" });

        api.delete.mockResolvedValueOnce({ data: { id: "d1" } });
        await removeDoctorLocation({ doctorId: "d1", locationId: "l1" });
        expect(api.delete).toHaveBeenCalledWith("/doctors/d1/locations/l1");
    });

    it("llama endpoints de catálogos y notificaciones", async () => {
        api.get.mockResolvedValue({ data: [] });
        await getLocations();
        expect(api.get).toHaveBeenCalledWith("/locations");

        await getUserNotifications("u1");
        expect(api.get).toHaveBeenCalledWith("/users/u1/notifications");

        api.patch.mockResolvedValueOnce({ data: { id: "n1" } });
        await markNotificationAsRead("n1");
        expect(api.patch).toHaveBeenCalledWith("/notifications/n1/read");
    });

    it("llama endpoints de disponibilidad medica", async () => {
        api.get.mockResolvedValueOnce({ data: [] });
        await getAvailabilities({ doctorId: "d1" });
        expect(api.get).toHaveBeenCalledWith("/availabilities", { params: { doctorId: "d1" } });

        api.post.mockResolvedValueOnce({ data: { id: "av1" } });
        await createAvailability({ doctorId: "d1", dayOfWeek: "LUNES", hourFrom: "09:00", hourTo: "12:00" });
        expect(api.post).toHaveBeenCalledWith("/availabilities", {
            doctorId: "d1",
            dayOfWeek: "LUNES",
            hourFrom: "09:00",
            hourTo: "12:00",
        });

        api.patch.mockResolvedValueOnce({ data: { id: "av1" } });
        await updateAvailability("av1", { hourTo: "13:00" });
        expect(api.patch).toHaveBeenCalledWith("/availabilities/av1", { hourTo: "13:00" });

        api.delete.mockResolvedValueOnce({ data: { id: "av1" } });
        await deleteAvailability("av1");
        expect(api.delete).toHaveBeenCalledWith("/availabilities/av1");
    });
});
