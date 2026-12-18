import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppointmentCard } from "@/components/AppointmentCard";

const appointment = {
    id: "turno-1",
    professional: "Dr. García",
    specialty: "Cardiología",
    date: "10/06/2026",
    time: "10:00",
    location: "Sede Palermo",
    cost: 1500,
};

describe("AppointmentCard", () => {
    it("renderiza el nombre del profesional", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("Dr. García")).toBeInTheDocument();
    });

    it("renderiza la especialidad", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("Cardiología")).toBeInTheDocument();
    });

    it("renderiza la fecha", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("10/06/2026")).toBeInTheDocument();
    });

    it("renderiza la ubicación", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("Sede Palermo")).toBeInTheDocument();
    });

    it("agrega el sufijo 'hs' cuando time no lo tiene", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("10:00 hs")).toBeInTheDocument();
    });

    it("no duplica el sufijo 'hs' cuando ya está en time", () => {
        render(
            <AppointmentCard
                appointment={{ ...appointment, time: "10:00 hs" }}
                onRemove={jest.fn()}
            />
        );
        expect(screen.getByText("10:00 hs")).toBeInTheDocument();
        expect(screen.queryByText("10:00 hs hs")).not.toBeInTheDocument();
    });

    it("renderiza el costo estimado", () => {
        render(<AppointmentCard appointment={appointment} onRemove={jest.fn()} />);
        expect(screen.getByText("$1500")).toBeInTheDocument();
    });

    it("llama a onRemove con el id al hacer click en eliminar", async () => {
        const onRemove = jest.fn();
        render(<AppointmentCard appointment={appointment} onRemove={onRemove} />);

        await userEvent.click(
            screen.getByRole("button", { name: /eliminar/i })
        );

        expect(onRemove).toHaveBeenCalledTimes(1);
        expect(onRemove).toHaveBeenCalledWith("turno-1");
    });
});
