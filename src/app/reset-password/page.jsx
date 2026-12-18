"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { NavigationLogo } from "@/app/_components/Navigation/Logo";
import { FormTextField } from "@/components/FormTextField";
import { useToast } from "@/hooks/useToast";
import { useModal } from "@/hooks/useModal";
import { MODAL_TYPES } from "@/app/_components/ModalManager";
import api from "@/services/api";

function ResetPasswordCard({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-12">
            <div className="mb-8">
                <NavigationLogo />
            </div>
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                {children}
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={null}>
            <ResetPasswordForm />
        </Suspense>
    );
}

function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const toast = useToast();
    const { openModal } = useModal();

    const resetPassword = useMutation({
        mutationFn: (newPassword) => api.post("/auth/reset-password", { token, newPassword }).then((res) => res.data),
        onError: (error) => {
            toast.error(error.response?.data?.error || "El enlace es inválido o expiró. Solicitá uno nuevo.");
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const { newPassword, confirmPassword } = Object.fromEntries(formData.entries());

        if (newPassword !== confirmPassword) {
            toast.error("Las contraseñas no coinciden.");
            return;
        }

        resetPassword.mutate(newPassword);
    };

    const goToLogin = () => {
        router.push("/");
        openModal(MODAL_TYPES.LOGIN);
    };

    if (!token) {
        return (
            <ResetPasswordCard>
                <div className="flex flex-col items-center text-center gap-3">
                    <FaExclamationTriangle className="text-amber-500" size={32} aria-hidden="true" />
                    <h1 className="text-lg font-bold text-slate-800">Enlace inválido</h1>
                    <p className="text-sm text-slate-500">
                        Este enlace de recuperación no es válido. Solicitá uno nuevo desde la pantalla de ingreso.
                    </p>
                    <Button color="primary" radius="xl" className="w-full font-semibold mt-2" onPress={() => router.push("/")}>
                        Volver al inicio
                    </Button>
                </div>
            </ResetPasswordCard>
        );
    }

    if (resetPassword.isSuccess) {
        return (
            <ResetPasswordCard>
                <div className="flex flex-col items-center text-center gap-3">
                    <FaCheckCircle className="text-emerald-500" size={32} aria-hidden="true" />
                    <h1 className="text-lg font-bold text-slate-800">Contraseña actualizada</h1>
                    <p className="text-sm text-slate-500">
                        Tu contraseña se restableció correctamente. Ya podés iniciar sesión con tu nueva contraseña.
                    </p>
                    <Button color="primary" radius="xl" className="w-full font-semibold mt-2" onPress={goToLogin}>
                        Iniciar sesión
                    </Button>
                </div>
            </ResetPasswordCard>
        );
    }

    return (
        <ResetPasswordCard>
            <h1 className="text-lg font-bold text-slate-800 mb-1">Restablecer contraseña</h1>
            <p className="text-sm text-slate-500 mb-6">
                Elegí una nueva contraseña para tu cuenta.
            </p>

            <Form className="space-y-5" onSubmit={handleSubmit}>
                <FormTextField
                    isRequired
                    name="newPassword"
                    type="password"
                    autoFocus
                    label="Nueva contraseña"
                    placeholder="Mínimo 6 caracteres"
                />

                <FormTextField
                    isRequired
                    name="confirmPassword"
                    type="password"
                    label="Confirmar contraseña"
                    placeholder="Repetí tu nueva contraseña"
                />

                <Button
                    type="submit"
                    color="primary"
                    isLoading={resetPassword.isPending}
                    className="w-full font-semibold shadow-lg shadow-blue-100"
                    radius="xl"
                >
                    Restablecer contraseña
                </Button>
            </Form>
        </ResetPasswordCard>
    );
}
