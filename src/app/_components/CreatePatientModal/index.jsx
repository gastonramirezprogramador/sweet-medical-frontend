"use client";

import { useState } from "react";
import { ModalBody, ModalFooter } from "@heroui/react/modal";
import { Button } from "@heroui/react/button";
import { Form } from "@heroui/react/form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useModal } from "@/hooks/useModal";
import { ModalLayout } from "@/components/ModalLayout";
import { ModalCloseHeader } from "@/components/ModalCloseHeader";
import { FormTextField } from "@/components/FormTextField";
import { FormSelectField } from "@/components/FormSelectField";
import { createPatient } from "@/services/patientService";
import { getProviders } from "@/services/catalogService";
import { MODAL_TYPES } from "../ModalManager";

export default function CreatePatientModal({ onClose }) {
    const { openModal } = useModal();
    const queryClient = useQueryClient();
    const [selectedProviderId, setSelectedProviderId] = useState("");
    const [selectedPlanId, setSelectedPlanId] = useState("");

    const providersQuery = useQuery({
        queryKey: ["providers"],
        queryFn: getProviders,
    });

    const mutation = useMutation({
        mutationFn: createPatient,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["pacientes"] });
            openModal(MODAL_TYPES.ALERT, {
                type: "success",
                title: "Paciente creado",
                message: "El paciente fue creado correctamente.",
            });
            onClose();
        },
        onError: (error) => {
            openModal(MODAL_TYPES.ALERT, {
                type: "danger",
                title: "Error",
                message: error.response?.data?.message || error.response?.data?.error || "No se pudo crear el paciente.",
            });
        },
    });

    const handleProviderChange = (key) => {
        setSelectedProviderId(key ?? "");
        // Los planes dependen del prestador: al cambiarlo, el plan elegido queda invalido.
        setSelectedPlanId("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        if (selectedProviderId) data.providerId = selectedProviderId;
        if (selectedPlanId) data.planId = selectedPlanId;

        mutation.mutate(data);
    };

    const providers = providersQuery.data ?? [];
    // /providers ya trae los planes anidados por prestador (cada uno con su propia
    // cobertura de specialties/procedures), no existe un endpoint /plans independiente.
    const plans = providers.find((p) => (p.id ?? p._id) === selectedProviderId)?.plans ?? [];

    return (
        <ModalLayout onClose={onClose} placement="center" size="md">
            <Form className="space-y-5 p-2" onSubmit={handleSubmit}>
                <ModalCloseHeader title="Nuevo Paciente" onClose={onClose} />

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
                        name="name"
                        type="text"
                        label="Nombre Completo"
                        placeholder="Juan Pérez"
                    />

                    <FormTextField
                        isRequired
                        name="dni"
                        type="text"
                        label="DNI"
                        placeholder="12345678"
                    />

                    <FormTextField
                        isRequired
                        name="email"
                        type="text"
                        label="Correo electronico"
                        placeholder="example@sweetmedical.com"
                    />

                    <FormSelectField
                        label="Cobertura médica"
                        placeholder="Seleccioná un prestador"
                        isLoading={providersQuery.isLoading}
                        selectedKey={selectedProviderId || null}
                        onSelectionChange={handleProviderChange}
                    >
                        {providers.map((p) => (
                            <FormSelectField.Item key={p.id ?? p._id} id={p.id ?? p._id} textValue={p.name}>
                                {p.name}
                            </FormSelectField.Item>
                        ))}
                    </FormSelectField>

                    <FormSelectField
                        label="Plan"
                        placeholder={selectedProviderId ? "Seleccioná un plan" : "Elegí primero un prestador"}
                        isDisabled={!selectedProviderId}
                        selectedKey={selectedPlanId || null}
                        onSelectionChange={(key) => setSelectedPlanId(key ?? "")}
                    >
                        {plans.map((plan) => (
                            <FormSelectField.Item key={plan.id ?? plan._id} id={plan.id ?? plan._id} textValue={plan.name}>
                                {plan.name}
                            </FormSelectField.Item>
                        ))}
                    </FormSelectField>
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
                        Crear Paciente
                    </Button>
                </ModalFooter>
            </Form>
        </ModalLayout>
    );
}
