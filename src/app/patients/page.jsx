"use client";

import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { DataTable } from "@/components/DataTable";
import { Toolbar } from "./_components/Toolbar";
import { LoadingState, ErrorState } from "./_components/TableStates";
import { patientsColumns } from "./_components/columns";

export default function Patients() {
    const [filterValue, setFilterValue] = useState("");

    const {
        data = [],
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ["pacientes"],
        queryFn: () =>
            api
                .get("/patients")
                .then((res) => res.data),
    });

    const filteredItems = data.filter((patient) => {
        const searchStr = filterValue.toLowerCase();
        const name = (patient.name || patient.nombre || "").toLowerCase();
        const dni = (patient.dni || "").toLowerCase();
        const email = (
            patient.user?.email ||
            patient.email ||
            ""
        ).toLowerCase();

        return (
            name.includes(searchStr) ||
            dni.includes(searchStr) ||
            email.includes(searchStr)
        );
    });

    return (
        <AppLayout title="Pacientes">
            <div className="space-y-6">
                <Toolbar
                    filterValue={filterValue}
                    onFilterChange={setFilterValue}
                    onRefetch={refetch}
                />

                {/* Contenedor de Tabla */}
                {isLoading ? (
                    <LoadingState />
                ) : error ? (
                    <ErrorState error={error} onRetry={refetch} />
                ) : (
                    <DataTable
                        aria-label="Listado de Pacientes"
                        columns={patientsColumns}
                        data={filteredItems}
                        className="shadow-sm border border-slate-100 rounded-2xl overflow-hidden"
                    />
                )}
            </div>
        </AppLayout>
    );
}