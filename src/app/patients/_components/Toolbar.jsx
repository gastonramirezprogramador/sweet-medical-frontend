"use client";

import {
    Button,
    Label,
    InputGroup,
    Description,
    TextField,
} from "@heroui/react";
import { FaSearch, FaUserPlus, FaSync, FaTimes } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";
import { MODAL_TYPES } from "@/app/_components/ModalManager";

export function Toolbar({ filterValue, onFilterChange, onRefetch }) {
    const { openModal } = useModal();

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <TextField className="w-full sm:max-w-[360px]">
                <Label>Buscar usuario</Label>
                <InputGroup>
                    <InputGroup.Prefix>
                        <FaSearch className="size-4 text-slate-400" aria-hidden="true" />
                    </InputGroup.Prefix>

                    <InputGroup.Input
                        placeholder="Buscar por nombre, DNI o email..."
                        value={filterValue}
                        onChange={(e) =>
                            onFilterChange(e.target.value)
                        }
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
                <Description>
                    Utiliza los criterios de búsqueda para filtrar la
                    lista.
                </Description>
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
                    className="w-full sm:w-auto font-medium shadow-lg shadow-blue-100"
                    radius="xl"
                    onPress={() => openModal(MODAL_TYPES.CREATE_PATIENT)}
                >
                    <FaUserPlus aria-hidden="true" />
                    Nuevo Paciente
                </Button>
            </div>
        </div>
    );
}
