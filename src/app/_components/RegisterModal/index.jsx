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
import { MODAL_TYPES } from "../ModalManager";
import { RegisterModalFields } from "./Fields";

export default function RegisterModal({ onClose, onSwitchToLogin }) {
    const { openModal } = useModal();

    const register = useMutation({
        mutationFn: (registerData) => {
            return { status: "success", user: registerData.username };
        },
        onSuccess: () => {
            openModal(MODAL_TYPES.ALERT, {
                type: "success",
                title: "Registro",
                message: "Tu cuenta ha sido creada correctamente. Ya podés iniciar sesión.",
            });
            onClose();
        },
        onError: (error) => {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Error de registro",
                message: error.response?.data?.error || "No se pudo completar el registro",
            });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        if (data.password !== data.confirmPassword) {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Validación",
                message: "Las contraseñas no coinciden.",
            });
            return;
        }

        register.mutate(data);
    };

    return (
        <ModalLayout onClose={onClose} placement="center" size="md">
            <Form className="space-y-5 p-2" onSubmit={handleSubmit}>
                <ModalCloseHeader title="Crear Cuenta" onClose={onClose} />

                <ModalBody className="space-y-4 pt-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                    <RegisterModalFields />
                </ModalBody>

                <ModalFooter className="flex flex-col gap-3 pb-4">
                    <Button
                        type="submit"
                        color="primary"
                        isLoading={register.isPending}
                        className="w-full font-semibold shadow-lg shadow-blue-100"
                        radius="xl"
                    >
                        Registrarse
                    </Button>

                    <p className="text-center text-xs text-slate-500 font-medium">
                        ¿Ya tenés cuenta?{" "}
                        <Link
                            href="#"
                            size="sm"
                            className="text-blue-600 hover:text-blue-700 font-semibold"
                            onPress={onSwitchToLogin}
                        >
                            Iniciá sesión
                        </Link>
                    </p>
                </ModalFooter>
            </Form>
        </ModalLayout>
    );
}
