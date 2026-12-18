"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { FaCheckCircle } from "react-icons/fa";

export function CompleteSection({ onComplete, isCompleting }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <FaCheckCircle
                        className="text-success"
                        size={16}
                        aria-hidden="true"
                    />
                    
                    Completar turno
                </h2>
            </CardHeader>
            <CardContent className="p-5">
                <Button
                    color="success"
                    onClick={onComplete}
                    isLoading={isCompleting}
                    className="font-medium text-white"
                >
                    Marcar como realizado
                </Button>
            </CardContent>
        </Card>
    );
}
