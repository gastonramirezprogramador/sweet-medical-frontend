import { render, screen } from "@testing-library/react";
import { DataTable } from "@/components/DataTable";

const columns = [
    {
        id: "name",
        accessorKey: "name",
        header: "Nombre",
    },
    {
        id: "age",
        accessorKey: "age",
        header: "Edad",
    },
];

const data = [
    { name: "Ana López", age: 30 },
    { name: "Carlos Ruiz", age: 45 },
];

describe("DataTable", () => {
    it("renderiza los encabezados de columna", () => {
        render(<DataTable columns={columns} data={data} aria-label="Tabla de prueba" />);
        expect(screen.getByText("Nombre")).toBeInTheDocument();
        expect(screen.getByText("Edad")).toBeInTheDocument();
    });

    it("renderiza los datos de cada fila", () => {
        render(<DataTable columns={columns} data={data} aria-label="Tabla de prueba" />);
        expect(screen.getByText("Ana López")).toBeInTheDocument();
        expect(screen.getByText("Carlos Ruiz")).toBeInTheDocument();
        expect(screen.getByText("30")).toBeInTheDocument();
        expect(screen.getByText("45")).toBeInTheDocument();
    });

    it("renderiza correctamente con data vacía", () => {
        render(<DataTable columns={columns} data={[]} aria-label="Sin datos" />);
        expect(screen.getByText("Nombre")).toBeInTheDocument();
        expect(screen.queryByText("Ana López")).not.toBeInTheDocument();
    });

    it("pasa aria-label a la tabla", () => {
        render(<DataTable columns={columns} data={data} aria-label="Listado de pacientes" />);
        const table = screen.getByRole("table");
        expect(table).toHaveAttribute("aria-label", "Listado de pacientes");
    });
});
