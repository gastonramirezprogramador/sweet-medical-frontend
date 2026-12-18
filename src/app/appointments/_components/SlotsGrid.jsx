"use client";

import { SlotCard } from "@/components/SlotCard";

export function SlotsGrid({ slots, onPreselect, isSlotPreselected }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {slots.map((slot) => (
                <SlotCard
                    key={`${slot.doctorId}-${slot.availabilityId}-${slot.startsAt}`}
                    slot={slot}
                    onPreselect={onPreselect}
                    isPreselected={isSlotPreselected?.(slot) ?? false}
                />
            ))}
        </div>
    );
}
