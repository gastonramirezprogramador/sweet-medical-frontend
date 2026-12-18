"use client";

import { Button } from "@heroui/react/button";
import { SearchField } from "@heroui/react/search-field";
import { FaSync } from "react-icons/fa";

export function Toolbar({ filterValue, onFilterChange, onRefresh }) {
    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Turnos Programados
                    </h2>
                    <p className="text-slate-500 text-sm">
                        Administra los turnos de tus pacientes
                    </p>
                </div>
                
                <Button
                    variant="flat"
                    onClick={onRefresh}
                    className="font-medium"
                >
                    <FaSync aria-hidden="true" />
                    Actualizar
                </Button>
            </div>

            <SearchField
                value={filterValue}
                onChange={onFilterChange}
                aria-label="Buscar por paciente, ID o práctica"
                variant="flat"
                className="max-w-md"
            >
                <SearchField.Group>
                    <SearchField.SearchIcon />
                    <SearchField.Input placeholder="Buscar por paciente, ID o práctica..." />
                    <SearchField.ClearButton />
                </SearchField.Group>
            </SearchField>
        </>
    );
}
