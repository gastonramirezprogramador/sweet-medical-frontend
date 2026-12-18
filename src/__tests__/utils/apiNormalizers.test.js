import {
    getEntityId,
    matchesUser,
    normalizeAvailability,
    normalizeDoctorAppointment,
    normalizeLocation,
    normalizeNotification,
    normalizePatientAppointment,
    normalizeProcedure,
    normalizeProfile,
    normalizeSpecialty,
    toIsoDateTime,
} from "@/utils/apiNormalizers";

describe("apiNormalizers", () => {
    it("getEntityId soporta id, _id y strings", () => {
        expect(getEntityId({ id: "1" })).toBe("1");
        expect(getEntityId({ _id: "2" })).toBe("2");
        expect(getEntityId("3")).toBe("3");
    });

    it("matchesUser compara usuario poblado o userId plano", () => {
        expect(matchesUser({ user: { id: "u1" } }, "u1")).toBe(true);
        expect(matchesUser({ userId: "u1" }, "u1")).toBe(true);
        expect(matchesUser({ userId: "u2" }, "u1")).toBe(false);
    });

    it("normaliza turno de paciente con datos poblados del backend", () => {
        const normalized = normalizePatientAppointment({
            id: "a1",
            startsAt: "2026-06-10T10:00:00.000Z",
            status: "CONFIRMADO",
            costs: 1200,
            doctor: { name: "Dra. López" },
            service: { type: "procedure", name: "Consulta" },
            location: { name: "Sede Centro", address: "Av. Siempre Viva 123" },
            availabilityId: "av1",
        });

        expect(normalized).toMatchObject({
            id: "a1",
            doctorName: "Dra. López",
            service: "Consulta",
            date: "2026-06-10T10:00:00.000Z",
            status: "CONFIRMADO",
            location: "Sede Centro",
            address: "Av. Siempre Viva 123",
            availabilityId: "av1",
        });
    });

    it("normaliza turno de paciente reservado por specialty", () => {
        const normalized = normalizePatientAppointment({
            id: "a2",
            startsAt: "2026-06-10T10:00:00.000Z",
            status: "CONFIRMADO",
            doctor: { name: "Dra. López" },
            service: { type: "specialty", name: "Cardiología" },
            location: { name: "Sede Centro", address: "Av. Siempre Viva 123" },
        });

        expect(normalized).toMatchObject({ service: "Cardiología" });
    });

    it("normaliza turno de médico con datos de paciente", () => {
        const normalized = normalizeDoctorAppointment({
            id: "a1",
            startsAt: "2026-06-10T10:00:00.000Z",
            status: "RESERVADO",
            patient: { name: "Juan Pérez", dni: "30123456" },
            service: { type: "procedure", name: "ECG" },
            location: { name: "Sede Centro", address: "Av. Siempre Viva 123" },
        });

        expect(normalized).toMatchObject({
            patientName: "Juan Pérez",
            patientDni: "30123456",
            service: "ECG",
            status: "RESERVADO",
        });
    });

    it("normaliza catálogos de servicios médicos", () => {
        expect(normalizeLocation({ id: "l1", name: "Centro", address: "Calle 1" })).toEqual({
            id: "l1",
            name: "Centro",
            address: "Calle 1",
            phone: "No informado",
        });
        expect(normalizeProcedure({ id: "p1", name: "ECG", durationMinutes: 30 })).toMatchObject({ duration: 30 });
        expect(normalizeSpecialty({ id: "s1", name: "Cardiología" })).toMatchObject({ patientsCount: 0 });
    });

    it("normaliza perfil sin inventar email ni teléfono", () => {
        const profile = normalizeProfile({
            user: { username: "ana", email: "ana@example.com" },
            patient: { name: "Ana", dni: "30123456", plan: { name: "Plan A" } },
            doctor: { name: "Dra. Ana", tuition: "MN 1", specialties: [{ name: "Clínica" }], locations: [] },
        });

        expect(profile.name).toBe("Dra. Ana");
        expect(profile.contact).toEqual({ email: "ana@example.com", phone: "No informado" });
        expect(profile.patient.coverage).toBe("Plan A");
        expect(profile.doctor.specialties).toEqual(["Clínica"]);
    });

    it("normaliza notificaciones y fechas datetime-local", () => {
        expect(normalizeNotification({ id: "n1", message: "Hola", isRead: false, createdAt: "2026-01-01" })).toMatchObject({
            id: "n1",
            message: "Hola",
            isRead: false,
        });
        expect(toIsoDateTime("2026-06-10T10:00")).toBe(new Date("2026-06-10T10:00").toISOString());
    });
});

