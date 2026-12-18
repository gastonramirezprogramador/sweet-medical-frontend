"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { SearchField } from "@heroui/react/search-field";
import { AvailableListEmpty } from "./AvailableListEmpty";
import { AvailableListItems } from "./AvailableListItems";

export function AvailableList({ procedures, searchValue, onSearchChange, onAssociate }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800">Asociar prácticas</h2>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
                <SearchField
                    value={searchValue}
                    onChange={onSearchChange}
                    aria-label="Buscar prácticas médicas..."
                    variant="flat"
                    className="max-w-md"
                >
                    <SearchField.Group>
                        <SearchField.SearchIcon />
                        <SearchField.Input placeholder="Buscar prácticas médicas..." />
                        <SearchField.ClearButton />
                    </SearchField.Group>
                </SearchField>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                    {procedures.length === 0 ? (
                        <AvailableListEmpty />
                    ) : (
                        <AvailableListItems procedures={procedures} onAssociate={onAssociate} />
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
