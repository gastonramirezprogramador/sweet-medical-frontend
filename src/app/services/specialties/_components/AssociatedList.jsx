"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { AssociatedListEmpty } from "./AssociatedListEmpty";
import { AssociatedListItems } from "./AssociatedListItems";

export function AssociatedList({ specialties, onDissociate }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800">Mis especialidades asociadas</h2>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
                {specialties.length === 0 ? (
                    <AssociatedListEmpty />
                ) : (
                    <AssociatedListItems specialties={specialties} onDissociate={onDissociate} />
                )}
            </CardContent>
        </Card>
    );
}
