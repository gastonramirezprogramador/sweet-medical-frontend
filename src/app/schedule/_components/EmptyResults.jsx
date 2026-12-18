"use client";

import { Card, CardContent } from "@heroui/react/card";

export function EmptyResults() {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardContent className="py-12 text-center">
                <p className="text-slate-500">No se encontraron turnos</p>
            </CardContent>
        </Card>
    );
}
