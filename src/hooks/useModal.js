import { useDispatch } from 'react-redux';
import { openModal, closeModal } from '@/store/modalSlice';

export const useModal = () => {
    const dispatch = useDispatch();

    return {
        openModal: (type, data = {}) => {
            dispatch(openModal({ type, data }));
        },
        closeModal: (id = null) => {
            dispatch(closeModal(id ? { id } : undefined));
        },
    };
};