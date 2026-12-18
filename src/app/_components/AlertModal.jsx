"use client";

import {
    ModalHeader,
    ModalHeading,
    ModalBody,
    ModalFooter,
} from "@heroui/react/modal";
import { Button } from "@heroui/react/button";
import { ModalLayout } from "@/components/ModalLayout";

export default function AlertModal({
    onClose,
    title = "Atención",
    message = "",
    type = "danger",
}) {
    const styles = {
        danger: { color: "text-danger", border: "border-danger" },
        warning: { color: "text-warning", border: "border-warning" },
        info: { color: "text-primary", border: "border-primary" },
    };

    const currentStyle = styles[type] || styles.info;

    return (
        <ModalLayout onClose={onClose} placement="center" size="md">
            <ModalHeader className="flex flex-col gap-1">
                <ModalHeading className={`${currentStyle.color}`}>
                    {title}
                </ModalHeading>
            </ModalHeader>
            <ModalBody>
                <p className="text-slate-600">{message}</p>
            </ModalBody>
			<ModalFooter>
				<Button
					color={type === "danger" ? "danger" : "primary"}
					variant="solid"
					onPress={onClose}
					className="w-full font-semibold"
					radius="xl"
				>
					Aceptar
				</Button>
			</ModalFooter>
        </ModalLayout>
    );
}
