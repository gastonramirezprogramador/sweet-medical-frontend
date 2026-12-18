"use client";

import { ModalBody, ModalFooter } from "@heroui/react/modal";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useModal } from "@/hooks/useModal";
import { ModalLayout } from "@/components/ModalLayout";
import { ModalCloseHeader } from "@/components/ModalCloseHeader";
import { FormTextField } from "@/components/FormTextField";
import { createDoctor } from "@/services/doctorService";
import { MODAL_TYPES } from "../ModalManager";

export default function CreateDoctorModal({ onClose }) {
    const { openModal } = useModal();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: createDoctor,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-doctors"] });
            openModal(MODAL_TYPES.ALERT, {
                type: "success",
                title: "Médico creado",
                message: "El médico fue creado correctamente.",
            });
            onClose();
        },
        onError: (error) => {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Error",
                message: error.response?.data?.message || error.response?.data?.error || "No se pudo crear el médico.",
            });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        mutation.mutate(Object.fromEntries(formData.entries()));
    };

    return (
        <ModalLayout onClose={onClose} placement="center" size="md">
            <Form className="space-y-5 p-2" onSubmit={handleSubmit}>
                <ModalCloseHeader title="Nuevo Médico" onClose={onClose} />

                <ModalBody className="space-y-4 pt-4">
                    <FormTextField
                        isRequired
                        name="username"
                        type="text"
                        autoFocus
                        label="Usuario"
                        placeholder="Nombre de Usuario"
                    />

                    <FormTextField
                        isRequired
                        name="password"
                        type="password"
                        label="Contraseña"
                        placeholder="Mínimo 6 caracteres"
                    />
                    
                    <FormTextField
                        isRequired
                        name="email"
                        type="text"
                        label="Correo electronico"
                        placeholder="example@sweetmedical.com"
                    />

                    <FormTextField
                        isRequired
                        name="name"
                        type="text"
                        label="Nombre Completo"
                        placeholder="Dr. Juan Pérez"
                    />
                    
                    <FormTextField
                        isRequired
                        name="tuition"
                        type="text"
                        label="Matrícula"
                        placeholder="MP 12345"
                    />
                </ModalBody>

                <ModalFooter className="pb-4">
                    <Button variant="flat" color="default" radius="xl" onPress={onClose}>
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        color="primary"
                        radius="xl"
                        isLoading={mutation.isPending}
                        className="font-semibold shadow-lg shadow-blue-100"
                    >
                        Crear Médico
                    </Button>
                </ModalFooter>
            </Form>
        </ModalLayout>
    );
}
