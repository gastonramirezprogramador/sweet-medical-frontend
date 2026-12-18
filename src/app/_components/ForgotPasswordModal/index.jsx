"use client";

import {
    ModalBody,
    ModalFooter,
} from "@heroui/react/modal";
import { Button } from "@heroui/react/button";
import { Link } from "@heroui/react/link";
import { Form } from "@heroui/react/form";
import { useMutation } from "@tanstack/react-query";
import { useModal } from "@/hooks/useModal";
import { ModalLayout } from "@/components/ModalLayout";
import { ModalCloseHeader } from "@/components/ModalCloseHeader";
import { FormTextField } from "@/components/FormTextField";
import api from "@/services/api";
import { MODAL_TYPES } from "../ModalManager";

export default function ForgotPasswordModal({ onClose }) {
    const { openModal } = useModal();

    const forgotPassword = useMutation({
        mutationFn: (data) => api.post("/auth/forgot-password", { email: data.email }).then((res) => res.data),
        onSuccess: () => {
            openModal(MODAL_TYPES.ALERT, {
                type: "success",
                title: "Correo enviado",
                message: "Te enviamos un correo con las instrucciones para restablecer tu contraseña.",
            });
            onClose();
        },
        onError: (error) => {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Error",
                message: error.response?.data?.error || "No se pudo procesar la solicitud",
            });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        forgotPassword.mutate(data);
    };

    return (
        <ModalLayout onClose={onClose} placement="center" size="md">
            <Form className="space-y-5 p-2" onSubmit={handleSubmit}>
                <ModalCloseHeader title="Recuperar Contraseña" onClose={onClose} />

                <ModalBody className="space-y-4">
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Ingresá tu correo electrónico registrado y te enviaremos un enlace para que puedas restablecer tu contraseña de forma segura.
                    </p>

                    <FormTextField
                        isRequired
                        name="email"
                        type="email"
                        autoFocus
                        label="Correo Electrónico"
                        placeholder="ejemplo@correo.com"
                    />
                </ModalBody>

                <ModalFooter className="flex flex-col gap-3 pb-4">
                    <Button
                        type="submit"
                        color="primary"
                        isLoading={forgotPassword.isPending}
                        className="w-full font-semibold shadow-lg shadow-blue-100"
                        radius="xl"
                    >
                        Enviar Enlace
                    </Button>

                    <p className="text-center text-xs text-slate-500 font-medium">
                        ¿Te acordaste?{" "}
                        <Link
                            href="#"
                            size="sm"
                            className="text-blue-600 hover:text-blue-700 font-semibold"
                            onPress={() => { onClose(); openModal(MODAL_TYPES.LOGIN); }}
                        >
                            Volver al ingreso
                        </Link>
                    </p>
                </ModalFooter>
            </Form>
        </ModalLayout>
    );
}
