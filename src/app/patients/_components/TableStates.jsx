"use client";

import { Card, CardContent } from "@heroui/react";
import { Button } from "@heroui/react";

export function LoadingState() {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardContent className="py-20 flex flex-col items-center justify-center gap-3">
                <span className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></span>
                <p className="text-slate-500 text-sm font-medium">
                    Cargando listado de pacientes...
                </p>
            </CardContent>
        </Card>
    );
}

export function ErrorState({ error, onRetry }) {
    return (
        <Card className="border border-red-100 bg-red-50/30 shadow-sm">
            <CardContent className="py-12 flex flex-col items-center justify-center gap-3 text-center">
                <p className="text-danger font-semibold">
                    Error al cargar pacientes
                </p>
                <p className="text-slate-500 text-sm max-w-md">
                    {error.message ||
                        "No se pudo conectar con el servidor"}
                </p>
                <Button
                    color="danger"
                    variant="flat"
                    onClick={onRetry}
                    radius="xl"
                    className="mt-2"
                >
                    Reintentar
                </Button>
            </CardContent>
        </Card>
    );
}
