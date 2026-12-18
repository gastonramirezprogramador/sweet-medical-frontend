const NOT_INFORMED = "No informado";

export function getEntityId(entity) {
    return (entity?.id ?? entity?._id ?? entity ?? "").toString();
}

export function matchesUser(entity, userId) {
    const expectedUserId = getEntityId(userId);
    if (!expectedUserId) return false;

    return (
        getEntityId(entity?.userId) === expectedUserId ||
        getEntityId(entity?.user) === expectedUserId
    );
}

export function toIsoDateTime(value) {
    if (!value) return value;
    return new Date(value).toISOString();
}

export function normalizePatientAppointment(appointment = {}) {
    return {
        id: getEntityId(appointment),
        doctorName: appointment.doctor?.name ?? NOT_INFORMED,
        service: appointment.service?.name ?? NOT_INFORMED,
        date: appointment.startsAt ?? appointment.date,
        status: appointment.status ?? "pending",
        location: appointment.location?.name ?? NOT_INFORMED,
        address: appointment.location?.address ?? NOT_INFORMED,
        coverage: formatCoverage(appointment),
        patientCost: appointment.costs ?? appointment.coverage?.patientCost ?? 0,
        availabilityId: getEntityId(appointment.availabilityId ?? appointment.availability),
        original: appointment,
    };
}

export function normalizeDoctorAppointment(appointment = {}) {
    return {
        id: getEntityId(appointment),
        patientName: appointment.patient?.name ?? appointment.patient?.user?.username ?? NOT_INFORMED,
        patientDni: appointment.patient?.dni ?? NOT_INFORMED,
        patientEmail: NOT_INFORMED,
        patientPhone: NOT_INFORMED,
        service: appointment.service?.name ?? NOT_INFORMED,
        date: appointment.startsAt ?? appointment.date,
        status: appointment.status ?? "confirmed",
        location: appointment.location?.name ?? NOT_INFORMED,
        address: appointment.location?.address ?? NOT_INFORMED,
        notes: "",
        availabilityId: getEntityId(appointment.availabilityId ?? appointment.availability),
        original: appointment,
    };
}

export function normalizeLocation(location = {}) {
    return {
        id: getEntityId(location),
        name: location.name ?? NOT_INFORMED,
        address: location.address ?? NOT_INFORMED,
        phone: location.phone ?? NOT_INFORMED,
    };
}

export function normalizeAvailability(availability = {}) {
    return {
        id: getEntityId(availability),
        doctorId: getEntityId(availability.doctorId ?? availability.doctor),
        dayOfWeek: availability.dayOfWeek ?? "LUNES",
        hourFrom: availability.hourFrom ?? availability.startTime ?? "09:00",
        hourTo: availability.hourTo ?? availability.endTime ?? "17:00",
        original: availability,
    };
}

export function normalizeProcedure(procedure = {}) {
    return {
        id: getEntityId(procedure),
        name: procedure.name ?? NOT_INFORMED,
        duration: procedure.durationMinutes ?? procedure.duration ?? 0,
        patientsCount: procedure.patientsCount ?? 0,
    };
}

export function normalizeSpecialty(specialty = {}) {
    return {
        id: getEntityId(specialty),
        name: specialty.name ?? NOT_INFORMED,
        patientsCount: specialty.patientsCount ?? 0,
    };
}

export function normalizeProfile({ user, patient, doctor } = {}) {
    return {
        name: doctor?.name ?? patient?.name ?? user?.username ?? NOT_INFORMED,
        contact: { email: user?.email ?? NOT_INFORMED, phone: NOT_INFORMED },
        doctor: doctor
            ? {
                tuition: doctor.tuition ?? NOT_INFORMED,
                specialties: (doctor.specialties ?? []).map((item) => item.name ?? getEntityId(item)),
                locations: (doctor.locations ?? []).map((item) => item.name ?? getEntityId(item)),
            }
            : null,
        patient: patient
            ? {
                dni: patient.dni ?? NOT_INFORMED,
                coverage: formatPatientCoverage(patient),
            }
            : null,
    };
}

export function normalizeNotification(notification = {}) {
    return {
        id: getEntityId(notification),
        message: notification.message ?? "",
        isRead: Boolean(notification.isRead),
        createdAt: notification.createdAt ?? notification.readAt ?? new Date().toISOString(),
    };
}

function formatCoverage(appointment) {
    if (appointment.coverage?.label) return appointment.coverage.label;
    if (appointment.coverage?.level) return appointment.coverage.level;
    if (appointment.costs !== undefined && appointment.costs !== null) {
        return `Costo paciente: $${appointment.costs}`;
    }
    return NOT_INFORMED;
}

function formatPatientCoverage(patient) {
    const provider = patient.provider?.name;
    const plan = patient.plan?.name;

    if (provider && plan) return `${provider} - ${plan}`;
    if (plan) return plan;
    if (provider) return provider;
    return NOT_INFORMED;
}
