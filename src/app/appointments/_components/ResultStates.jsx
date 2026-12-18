"use client";

import { Card, CardContent } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Spinner } from "@heroui/react/spinner";
import { FaExclamationTriangle, FaSearch, FaStethoscope } from "react-icons/fa";

export function IdleState() {
    return (
        <Card className="border border-slate-100 shadow-sm bg-white">
            <CardContent className="py-20 flex flex-col items-center justify-center text-center">
                <span className="text-4xl mb-4">
                    <FaStethoscope aria-hidden="true" />
                </span>
                <h3 className="text-slate-700 font-bold mb-1">
                    Búsqueda de turnos
                </h3>
                <p className="text-slate-400 text-sm max-w-sm">
                    Por favor, seleccione una <strong>Especialidad</strong> o{" "}
                    <strong>Práctica / Estudio</strong> en el panel de filtros
                    para comenzar la búsqueda.
                </p>
            </CardContent>
        </Card>
    );
}

export function LoadingState() {
    return (
        <Card className="border border-slate-100 shadow-sm bg-white">
            <CardContent className="py-20 flex flex-col items-center justify-center text-center">
                <Spinner size="lg" color="primary" className="mb-4" />
                <h3 className="text-slate-700 font-bold mb-1">
                    Buscando turnos disponibles
                </h3>
                <p className="text-slate-400 text-sm">
                    Esto puede demorar unos segundos...
                </p>
            </CardContent>
        </Card>
    );
}

export function ErrorState({ errorMessage, onRetry }) {
    return (
        <Card className="border border-red-100 bg-red-50/20 shadow-sm">
            <CardContent className="py-16 flex flex-col items-center justify-center text-center gap-3">
                <span className="text-4xl">
                    <FaExclamationTriangle aria-hidden="true" />
                </span>
                <h3 className="text-red-700 font-bold mb-1">
                    Error al buscar turnos
                </h3>
                <p className="text-slate-600 text-sm max-w-md">
                    {errorMessage}
                </p>
                <Button
                    color="danger"
                    variant="flat"
                    radius="xl"
                    onClick={onRetry}
                    className="mt-2"
                >
                    Reintentar búsqueda
                </Button>
            </CardContent>
        </Card>
    );
}

export function EmptyState() {
    return (
        <Card className="border border-slate-100 shadow-sm bg-white">
            <CardContent className="py-20 flex flex-col items-center justify-center text-center">
                <span className="text-4xl mb-4">
                    <FaSearch aria-hidden="true" />
                </span>
                <h3 className="text-slate-700 font-bold mb-1">
                    Sin turnos disponibles
                </h3>
                <p className="text-slate-400 text-sm max-w-sm">
                    No encontramos turnos con los filtros actuales. Probá
                    ampliando el rango de fechas o eligiendo otro profesional.
                </p>
            </CardContent>
        </Card>
    );
}
