"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Input } from "@heroui/react/input";
import { FaTimes, FaExclamationTriangle } from "react-icons/fa";

export function CancelSection({
    cancelReason,
    onChangeReason,
    onCancel,
    isCancelling,
}) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <FaTimes
                        className="text-danger"
                        size={16}
                        aria-hidden="true"
                    />

                    Cancelar turno
                </h2>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
                <Input
                    label="Motivo de cancelación"
                    placeholder="Ingresá el motivo (requerido)"
                    value={cancelReason}
                    onChange={(e) => onChangeReason(e.target.value)}
                    variant="flat"
                />

                <Button
                    color="danger"
                    onClick={onCancel}
                    isLoading={isCancelling}
                    className="font-medium"
                >
                    Cancelar turno
                </Button>

                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <FaExclamationTriangle
                        aria-hidden="true"
                        className="shrink-0"
                    />
                    
                    <span>
                        La cancelación debe realizarse con al menos 1 hora de
                        anticipación.
                    </span>
                </p>
            </CardContent>
        </Card>
    );
}
