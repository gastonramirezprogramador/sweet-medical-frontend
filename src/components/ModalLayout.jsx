"use client";

import { ModalBackdrop, ModalContainer, ModalDialog } from "@heroui/react/modal";

export const ModalLayout = ({ 
    onClose, 
    size = "md", 
    placement = "center", 
    children,
    isDismissable = false,
    isKeyboardDismissDisabled = false,
    scroll = "inside"
}) => {
    return (
        <ModalBackdrop 
            isOpen={true} 
            onOpenChange={onClose}
            isDismissable={isDismissable}
            isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        >
            <ModalContainer size={size} placement={placement} scroll={scroll}>
                <ModalDialog>
                    {children}
                </ModalDialog>
            </ModalContainer>
        </ModalBackdrop>
    );
};