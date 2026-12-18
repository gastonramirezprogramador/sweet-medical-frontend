"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { AssociatedListEmpty } from "./AssociatedListEmpty";
import { AssociatedListItems } from "./AssociatedListItems";

export function AssociatedList({ procedures, onDissociate }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800">Mis prácticas asociadas</h2>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
                {procedures.length === 0 ? (
                    <AssociatedListEmpty />
                ) : (
                    <AssociatedListItems procedures={procedures} onDissociate={onDissociate} />
                )}
            </CardContent>
        </Card>
    );
}
