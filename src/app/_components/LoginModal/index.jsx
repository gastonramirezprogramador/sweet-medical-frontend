"use client";

import {
    ModalBody,
    ModalFooter,
} from "@heroui/react/modal";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { useMutation } from "@tanstack/react-query";
import api from "@/services/api";
import { useRouter } from "next/navigation";
import { useModal } from "@/hooks/useModal";
import { ModalLayout } from "@/components/ModalLayout";
import { ModalCloseHeader } from "@/components/ModalCloseHeader";
import { FormTextField } from "@/components/FormTextField";
import { useDispatch } from "react-redux";
import { setToken } from "@/store/authSlice";
import { MODAL_TYPES } from "../ModalManager";

export default function LoginModal({ onClose }) {
    const router = useRouter();
    const dispatch = useDispatch();
    const { openModal } = useModal();

    const login = useMutation({
        mutationFn: (loginData) => api.post("/auth/login", loginData).then((res) => res.data),
        onSuccess: (data) => {
            localStorage.setItem("refreshToken", data.refreshToken);
            dispatch(setToken(data.accessToken));

            onClose();
            router.push("/home");
        },
        onError: (error) => {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Ingreso",
                message: error.response?.data?.error || "Error al iniciar sesión",
            });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const credentials = Object.fromEntries(formData.entries());
        login.mutate(credentials);
    };

	const openRegisterModal = () => {
		onClose();
		openModal(MODAL_TYPES.REGISTER);
	}

	const openForgotPasswordModal = () => {
		onClose();
		openModal(MODAL_TYPES.FORGOT_PASSWORD);
	}

	return (
		<ModalLayout onClose={onClose} placement="center" size="md">
			<Form className="space-y-5 p-2" onSubmit={handleSubmit}>
				<ModalCloseHeader title="Iniciar Sesión" onClose={onClose} />

				<ModalBody className="space-y-4 pt-4">
					<FormTextField
						isRequired
						name="username"
						type="text"
						autoFocus
						label="Usuario"
						placeholder="Ingrese su nombre de usuario"
					/>

					<FormTextField
						isRequired
						name="password"
						type="password"
						label="Contraseña"
						placeholder="Ingrese su contraseña"
					/>

					<div className="flex justify-end items-center">
						<Button
							variant="light"
							size="sm"
							className="text-blue-600 hover:text-blue-700 font-semibold p-0 h-auto min-w-0 bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent"
							onPress={openForgotPasswordModal}
						>
							¿Olvidaste tu contraseña?
						</Button>
					</div>
				</ModalBody>

				<ModalFooter className="flex flex-col gap-3 pb-4">
					<Button
						type="submit"
						color="primary"
						className="w-full font-semibold shadow-lg shadow-blue-100"
						radius="xl"
					>
						Ingresar
					</Button>

					{/*<p className="text-center text-xs text-slate-500 font-medium flex items-center justify-center gap-1">
						¿No tenés cuenta?

						<Button
							variant="light"
							size="sm"
							className="text-blue-600 hover:text-blue-700 font-semibold p-0 h-auto min-w-0 bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent"
							onPress={openRegisterModal}
						>
							Registrate
						</Button>
					</p>*/}
				</ModalFooter>
			</Form>
		</ModalLayout>
	);
}
