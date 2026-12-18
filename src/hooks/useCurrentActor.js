import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getCurrentUser, resolveCurrentProfile } from "@/services/currentUserService";

export function useCurrentUser() {
    const token = useSelector((state) => state.auth.token);

    return useQuery({
        queryKey: ["current-user", token],
        queryFn: getCurrentUser,
        enabled: Boolean(token),
        retry: false,
    });
}

export function useCurrentPatient() {
    return useCurrentUser();
}

export function useCurrentDoctor() {
    return useCurrentUser();
}

export function useCurrentProfile() {
    const token = useSelector((state) => state.auth.token);

    return useQuery({
        queryKey: ["current-profile", token],
        queryFn: resolveCurrentProfile,
        enabled: Boolean(token),
        retry: false,
    });
}
