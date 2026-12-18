"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { DataTable } from "@/components/DataTable";
import { getAllDoctors } from "@/services/doctorService";
import { Toolbar } from "./_components/Toolbar";
import { LoadingState, ErrorState } from "./_components/TableStates";
import { doctorsColumns } from "./_components/columns";

export default function AdminDoctorsPage() {
    const [filterValue, setFilterValue] = useState("");

    const { data = [], isLoading, error, refetch } = useQuery({
        queryKey: ["admin-doctors"],
        queryFn: getAllDoctors,
    });

    const filteredItems = data.filter((doctor) => {
        const search = filterValue.toLowerCase();
        return (
            (doctor.name ?? "").toLowerCase().includes(search) ||
            (doctor.tuition ?? "").toLowerCase().includes(search)
        );
    });

    return (
        <AppLayout title="Médicos">
            <div className="space-y-6">
                <Toolbar
                    filterValue={filterValue}
                    onFilterChange={setFilterValue}
                    onRefetch={refetch}
                />

                {isLoading ? (
                    <LoadingState />
                ) : error ? (
                    <ErrorState error={error} onRetry={refetch} />
                ) : (
                    <DataTable
                        aria-label="Listado de Médicos"
                        columns={doctorsColumns}
                        data={filteredItems}
                        className="shadow-sm border border-slate-100 rounded-2xl overflow-hidden"
                    />
                )}
            </div>
        </AppLayout>
    );
}
