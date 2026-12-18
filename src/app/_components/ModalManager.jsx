"use client";
import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "@/store/modalSlice";

import LoginModal from "@/app/_components/LoginModal";
import AlertModal from "@/app/_components/AlertModal";
import RegisterModal from "@/app/_components/RegisterModal";
import ForgotPasswordModal from "@/app/_components/ForgotPasswordModal";
import CreateDoctorModal from "@/app/_components/CreateDoctorModal";
import CreatePatientModal from "@/app/_components/CreatePatientModal";

export const MODAL_TYPES = Object.freeze({
    LOGIN: "LOGIN",
    REGISTER: "REGISTER",
    FORGOT_PASSWORD: "FORGOT_PASSWORD",
    ALERT: "ALERT",
    CREATE_DOCTOR: "CREATE_DOCTOR",
    CREATE_PATIENT: "CREATE_PATIENT",
});

const MODAL_COMPONENTS = {
    [MODAL_TYPES.LOGIN]: LoginModal,
    [MODAL_TYPES.REGISTER]: RegisterModal,
    [MODAL_TYPES.FORGOT_PASSWORD]: ForgotPasswordModal,
    [MODAL_TYPES.ALERT]: AlertModal,
    [MODAL_TYPES.CREATE_DOCTOR]: CreateDoctorModal,
    [MODAL_TYPES.CREATE_PATIENT]: CreatePatientModal,
};

const ModalManager = () => {
    const dispatch = useDispatch();
    const { stack } = useSelector((state) => state.modal);

    if (stack.length === 0) return null;

    return (
        <>
            {stack.map((modal) => {
                const ModalComponent = MODAL_COMPONENTS[modal.type];

                if (!ModalComponent) return null;

                return (
                    <ModalComponent
                        key={modal.id}
                        {...modal.data}
                        onClose={() => dispatch(closeModal({ id: modal.id }))}
                    />
                );
            })}
        </>
    );
};

export default ModalManager;
