"use client";

import { ModalHeader, ModalHeading } from "@heroui/react/modal";
import { Button } from "@heroui/react/button";

export const ModalCloseHeader = ({ title, onClose }) => {
    return (
        <ModalHeader className="flex flex-row items-center justify-between pb-2 border-b border-slate-50">
            <ModalHeading className="text-xl font-extrabold text-slate-800">{title}</ModalHeading>

            <Button
                isIconOnly
                variant="light"
                slot="close"
                aria-label="Cerrar"
                className="text-slate-400 hover:text-slate-600 rounded-full"
                onPress={onClose}
            >
                ✕
            </Button>
        </ModalHeader>
    );
};
