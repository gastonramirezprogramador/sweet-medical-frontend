"use client";

import { Button, Label, InputGroup, Description, TextField } from "@heroui/react";
import { FaSearch, FaSync, FaTimes, FaUserMd } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";
import { MODAL_TYPES } from "@/app/_components/ModalManager";

export function Toolbar({ filterValue, onFilterChange, onRefetch }) {
    const { openModal } = useModal();

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <TextField className="w-full sm:max-w-[360px]">
                <Label>Buscar médico</Label>
                <InputGroup>
                    <InputGroup.Prefix>
                        <FaSearch className="size-4 text-slate-400" aria-hidden="true" />
                    </InputGroup.Prefix>

                    <InputGroup.Input
                        placeholder="Buscar por nombre o matrícula..."
                        value={filterValue}
                        onChange={(e) => onFilterChange(e.target.value)}
                        variant="flat"
                        radius="xl"
                    />

                    {filterValue && (
                        <InputGroup.Suffix>
                            <button
                                onClick={() => onFilterChange("")}
                                className="p-1 hover:text-gray-600 transition-colors"
                                aria-label="Limpiar búsqueda"
                            >
                                <FaTimes className="size-4 text-slate-400" aria-hidden="true" />
                            </button>
                        </InputGroup.Suffix>
                    )}
                </InputGroup>
                <Description>Filtrá por nombre o matrícula.</Description>
            </TextField>

            <div className="flex gap-2 w-full sm:w-auto">
                <Button
                    variant="flat"
                    color="default"
                    onClick={onRefetch}
                    isIconOnly
                    radius="xl"
                    aria-label="Actualizar"
                >
                    <FaSync aria-hidden="true" />
                </Button>
                <Button
                    color="primary"
                    radius="xl"
                    className="w-full sm:w-auto font-medium shadow-lg shadow-blue-100"
                    onPress={() => openModal(MODAL_TYPES.CREATE_DOCTOR)}
                >
                    <FaUserMd aria-hidden="true" />
                    Nuevo Médico
                </Button>
            </div>
        </div>
    );
}
