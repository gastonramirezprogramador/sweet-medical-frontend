"use client";

import { useState, useEffect, useCallback } from "react";
import {
    getSpecialties,
    getProcedures,
    getLocations,
    getDoctors,
    searchSlots
} from "@/services/slotService";
import { useCurrentPatient } from "@/hooks/useCurrentActor";

// Helper para formatear una fecha (con offset opcional) a YYYY-MM-DD
function getDateString(offsetDays = 0) {
    const date = new Date();
    if (offsetDays) date.setDate(date.getDate() + offsetDays);
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
}

// Valores por defecto de filtros (fuente unica de verdad)
function getDefaultFilters() {
    return {
        specialtyId: "",
        procedureId: "",
        locationId: "",
        doctorId: "",
        from: getDateString(),
        to: getDateString(14),
        page: 1,
        limit: 10,
        sort: "date_asc"
    };
}

/**
 * Hook para orquestar la busqueda de turnos y aislar los efectos colaterales de la vista.
 */
export function useAppointmentSearch() {
    const currentPatientQuery = useCurrentPatient();
    const patientId = currentPatientQuery.data?.patientId;

    const [catalogs, setCatalogs] = useState({
        specialties: [],
        procedures: [],
        locations: [],
        doctors: []
    });

    const [filters, setFilters] = useState(getDefaultFilters);

    const [slots, setSlots] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
    const [errorMessage, setErrorMessage] = useState("");

    // Cargar catalogos reales del backend al montar.
    useEffect(() => {
        Promise.all([getSpecialties(), getProcedures(), getLocations(), getDoctors()])
            .then(([specialties, procedures, locations, doctors]) => {
                setCatalogs({ specialties, procedures, locations, doctors });
            })
            .catch(err => {
                console.error("Error al cargar catalogos del backend:", err);
            });
    }, []);

    // Funcion para ejecutar la busqueda en el backend.
    const executeSearch = useCallback((currentFilters) => {
        if (!currentFilters.specialtyId && !currentFilters.procedureId) {
            setSlots([]);
            setPagination(null);
            setStatus("idle");
            return;
        }

        setStatus("loading");
        setErrorMessage("");

        const params = {
            ...currentFilters,
            patientId: patientId || undefined
        };

        searchSlots(params)
            .then(response => {
                setSlots(response.data || []);
                setPagination(response.pagination || null);
                setStatus("success");
            })
            .catch(err => {
                console.error("Error buscando turnos:", err);
                const msg = err.response?.data?.message || err.message || "Error al buscar turnos disponibles";
                setErrorMessage(msg);
                setStatus("error");
            });
    }, [patientId]);

    // Ejecutar la busqueda cuando cambian los filtros principales con debounce.
    useEffect(() => {
        const timer = setTimeout(() => {
            executeSearch(filters);
        }, 50);
        return () => clearTimeout(timer);
    }, [filters, executeSearch]);

    // Actualizar un filtro individual.
    const updateFilter = useCallback((key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            page: 1
        }));
    }, []);

    // Limpiar filtros restableciendo valores por defecto.
    const resetFilters = useCallback(() => {
        setFilters(getDefaultFilters());
    }, []);

    const handlePageChange = useCallback((newPage) => {
        setFilters(prev => ({
            ...prev,
            page: newPage
        }));
    }, []);

    const handleSortChange = useCallback((newSort) => {
        setFilters(prev => ({
            ...prev,
            sort: newSort,
            page: 1
        }));
    }, []);

    // Enviar el turno preseleccionado al carrito.
    const handlePreselect = useCallback((slot) => {
        if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("preselect-slot", { detail: slot }));
            window.dispatchEvent(new CustomEvent("show-toast", {
                detail: { type: "success", message: "Turno preseleccionado exitosamente" }
            }));
        }
    }, []);

    return {
        catalogs,
        filters,
        slots,
        pagination,
        status,
        errorMessage,
        updateFilter,
        resetFilters,
        handlePageChange,
        handleSortChange,
        handlePreselect,
        executeSearch
    };
}
