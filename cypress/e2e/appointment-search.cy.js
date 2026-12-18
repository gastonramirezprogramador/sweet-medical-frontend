const patientUser = {
    id: "user-1",
    username: "paciente.e2e",
    roles: ["patient"],
    patientId: "patient-1",
    doctorId: null,
};

const appointmentSlot = {
    doctorId: "doctor-1",
    availabilityId: "availability-1",
    startsAt: "2026-07-02T13:30:00.000Z",
    doctor: {
        id: "doctor-1",
        name: "Dra. Ana Vidal",
        tuition: "MN 12345",
    },
    service: {
        id: "specialty-1",
        type: "specialty",
        name: "Cardiología",
    },
    location: {
        id: "location-1",
        name: "Clínica Centro",
        address: "Av. Corrientes 1234",
    },
    coverage: {
        level: "TOTAL",
        patientCost: 0,
    },
};

describe("Búsqueda de turnos", () => {
    beforeEach(() => {
        cy.clearLocalStorage();

        cy.intercept("POST", "**/auth/login", {
            statusCode: 200,
            body: {
                accessToken: "e2e-access-token",
                refreshToken: "e2e-refresh-token",
            },
        }).as("login");

        cy.intercept("GET", "**/users/me", {
            statusCode: 200,
            body: patientUser,
        }).as("currentUser");

        cy.intercept("GET", "**/patients/patient-1/appointments", {
            statusCode: 200,
            body: [],
        }).as("patientAppointments");

        cy.intercept("GET", "**/users/user-1/notifications*", {
            statusCode: 200,
            body: [],
        }).as("notifications");

        cy.intercept("GET", "**/specialties", {
            statusCode: 200,
            body: [{ id: "specialty-1", name: "Cardiología" }],
        }).as("specialties");

        cy.intercept("GET", "**/procedures", {
            statusCode: 200,
            body: [],
        }).as("procedures");

        cy.intercept("GET", "**/locations", {
            statusCode: 200,
            body: [{ id: "location-1", name: "Clínica Centro" }],
        }).as("locations");

        cy.intercept("GET", "**/doctors", {
            statusCode: 200,
            body: [{ id: "doctor-1", name: "Dra. Ana Vidal" }],
        }).as("doctors");

        cy.intercept("GET", "**/slots?*", (req) => {
            expect(req.query.specialtyId).to.eq("specialty-1");
            expect(req.query.patientId).to.eq("patient-1");

            req.reply({
                statusCode: 200,
                body: {
                    data: [appointmentSlot],
                    pagination: {
                        page: 1,
                        limit: 10,
                        total: 1,
                    },
                },
            });
        }).as("searchSlots");
    });

    it("permite iniciar sesión, buscar turnos por especialidad y preseleccionar un resultado", () => {
        cy.visit("/");

        cy.contains("button", "Ingresar").click();
        cy.contains("Iniciar").should("be.visible");

        cy.get('input[name="username"]').type(patientUser.username);
        cy.get('input[name="password"]').type("123456{enter}");

        cy.wait("@login");
        cy.wait("@currentUser");
        cy.location("pathname", { timeout: 10000 }).should("eq", "/home");

        cy.contains("Buscar un turno").click();
        cy.location("pathname", { timeout: 10000 }).should("eq", "/appointments");

        cy.wait(["@specialties", "@procedures", "@locations", "@doctors"]);

        cy.get("#specialty-select").select("Cardiología");
        cy.wait("@searchSlots");

        cy.contains("Dra. Ana Vidal").should("be.visible");
        cy.contains("Cardiología").should("be.visible");
        cy.contains("Clínica Centro").should("be.visible");
        cy.contains("Sin cargo").should("be.visible");

        cy.contains("button", "Preseleccionar").click();
        cy.contains("Ya preseleccionado").should("be.visible");
    });
});
