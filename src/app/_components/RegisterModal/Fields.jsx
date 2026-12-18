"use client";

import { FormTextField } from "@/components/FormTextField";

export const RegisterModalFields = () => {
    return (
        <>
            <FormTextField
                isRequired
                name="name"
                type="text"
                autoFocus
                label="Nombre Completo"
                placeholder="Juan Pérez"
            />

            <FormTextField
                isRequired
                name="email"
                type="email"
                label="Email"
                placeholder="ejemplo@correo.com"
            />

            <FormTextField
                isRequired
                name="username"
                type="text"
                label="Usuario"
                placeholder="Elija un nombre de usuario"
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
                name="confirmPassword"
                type="password"
                label="Confirmar Contraseña"
                placeholder="Repita su contraseña"
            />
        </>
    );
};
