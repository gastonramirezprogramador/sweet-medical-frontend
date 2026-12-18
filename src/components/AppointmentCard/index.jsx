"use client";

import { Card, CardContent } from "@heroui/react";
import { AppointmentCardDetails } from "./Details";
import { AppointmentCardRemoveButton } from "./RemoveButton";

export function AppointmentCard({ appointment, onRemove }) {
    const { id, professional, specialty, date, time, location, cost } =
        appointment;

    return (
        <Card className="p-2 bg-slate-50 border border-slate-100 shadow-none transition-all group hover:border-indigo-200">
            <CardContent className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
                <AppointmentCardDetails
                    professional={professional}
                    specialty={specialty}
                    date={date}
                    time={time}
                    location={location}
                    cost={cost}
                />
                
                <AppointmentCardRemoveButton id={id} onRemove={onRemove} />
            </CardContent>
        </Card>
    );
}
