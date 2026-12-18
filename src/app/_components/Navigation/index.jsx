"use client";

import { useModal } from "@/hooks/useModal";
import { MODAL_TYPES } from "../ModalManager";
import { NavigationLogo } from "./Logo";
import { NavigationMenu } from "./Menu";
import { NavigationActions } from "./Actions";

export const Navigation = () => {
    const { openModal } = useModal();

    const openLoginModal = () => {
        openModal(MODAL_TYPES.LOGIN);
    }

	const openRegisterModal = () => {
        openModal(MODAL_TYPES.REGISTER);
    }

    return (
        <nav aria-label="Navegación principal" className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
					<NavigationLogo />
					<NavigationMenu />
					<NavigationActions onLogin={openLoginModal} onRegister={openRegisterModal} />
                </div>
            </div>
        </nav>
    );
};
