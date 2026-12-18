import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { SlotCard } from "@/components/SlotCard";

// Mock de react-icons para evitar problemas en testing
jest.mock("react-icons/fa", () => ({
    FaCalendarAlt: () => <span>CalendarIcon</span>,
    FaMapMarkerAlt: () => <span>MapMarkerIcon</span>,
    FaUserMd: () => <span>UserMdIcon</span>,
    FaChevronRight: () => <span>ChevronRightIcon</span>,
}));

describe("SlotCard", () => {
    const defaultSlot = {
        id: "1",
        doctor: { name: "Dr. Juan Pérez", tuition: "12345" },
        startsAt: "2026-06-10T14:30:00.000Z",
        service: { name: "Cardiología", type: "consultation" },
        location: { name: "Sede Palermo", address: "Av. Santa Fe 1234" },
        coverage: { patientCost: 1500, level: "PARCIAL" },
    };

    it("renderiza correctamente el nombre del profesional y su matrÃ­cula", () => {
        render(<SlotCard slot={defaultSlot} onPreselect={jest.fn()} />);

        expect(screen.getByText("Dr. Juan Pérez")).toBeInTheDocument();
        expect(screen.getByText("Mat. 12345")).toBeInTheDocument();
    });

    it("renderiza etiqueta Especialidad para consultas de especialidades", () => {
        render(<SlotCard slot={defaultSlot} onPreselect={jest.fn()} />);

        expect(screen.getByText("Especialidad")).toBeInTheDocument();
        expect(screen.getByText("Cardiología")).toBeInTheDocument();
    });

    it("renderiza etiqueta Práctica / Estudio para procedimientos mÃ©dicos", () => {
        const slotProcedure = {
            ...defaultSlot,
            service: { name: "Ecografía", type: "procedure" },
        };
        render(<SlotCard slot={slotProcedure} onPreselect={jest.fn()} />);

        expect(screen.getByText("Práctica / Estudio")).toBeInTheDocument();
        expect(screen.getByText("Ecografía")).toBeInTheDocument();
    });

    it("renderiza la fecha, hora y ubicaciÃ³n en base a las utilidades", () => {
        render(<SlotCard slot={defaultSlot} onPreselect={jest.fn()} />);

        // 2026-06-10T14:30:00.000Z -> MiÃ© 10/06 y 14:30 hs
        expect(screen.getByText(/14:30 hs/)).toBeInTheDocument();
        expect(screen.getByText("Sede Palermo")).toBeInTheDocument();
        expect(screen.getByText("Av. Santa Fe 1234")).toBeInTheDocument();
    });

    it("renderiza 'Sin cargo' y chip 'Cubierto 100%' cuando el costo al paciente es 0", () => {
        const slotFree = {
            ...defaultSlot,
            coverage: { patientCost: 0, level: "TOTAL" },
        };
        render(<SlotCard slot={slotFree} onPreselect={jest.fn()} />);

        expect(screen.getByText("Sin cargo")).toBeInTheDocument();
        expect(screen.getByText("Cubierto 100%")).toBeInTheDocument();
    });

    it("renderiza costo formateado y chip 'Copago' para cobertura parcial", () => {
        render(<SlotCard slot={defaultSlot} onPreselect={jest.fn()} />);

        expect(screen.getByText("$1.500")).toBeInTheDocument();
        expect(screen.getByText("Copago")).toBeInTheDocument();
    });

    it("renderiza chip 'No cubierto' cuando la cobertura es NO_CUBIERTA", () => {
        const slotUncovered = {
            ...defaultSlot,
            coverage: { patientCost: 8000, level: "NO_CUBIERTA" },
        };
        render(<SlotCard slot={slotUncovered} onPreselect={jest.fn()} />);

        expect(screen.getByText("$8.000")).toBeInTheDocument();
        expect(screen.getByText("No cubierto")).toBeInTheDocument();
    });

    it("llama a la callback onPreselect al hacer click en el botÃ³n", () => {
        const handlePreselect = jest.fn();
        render(<SlotCard slot={defaultSlot} onPreselect={handlePreselect} />);

        const button = screen.getByRole("button", { name: /preseleccionar/i });
        fireEvent.click(button);

        expect(handlePreselect).toHaveBeenCalledTimes(1);
        expect(handlePreselect).toHaveBeenCalledWith(defaultSlot);
    });
    it("deshabilita el boton si el turno ya esta preseleccionado", () => {
        const handlePreselect = jest.fn();
        render(<SlotCard slot={defaultSlot} onPreselect={handlePreselect} isPreselected />);

        const button = screen.getByRole("button", { name: /ya preseleccionado/i });
        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handlePreselect).not.toHaveBeenCalled();
    });
});
