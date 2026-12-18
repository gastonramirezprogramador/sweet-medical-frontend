"use client";

import { Card, CardContent } from "@heroui/react/card";

export function EmptyNotifications() {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardContent className="py-16 text-center">
                <p className="text-slate-400">No tenés notificaciones</p>
            </CardContent>
        </Card>
    );
}
