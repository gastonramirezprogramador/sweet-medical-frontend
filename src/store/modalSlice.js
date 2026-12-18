import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
    name: "modal",
    initialState: { stack: [] },
    reducers: {
        openModal: (state, action) => {
            state.stack.push({
                id: `${action.payload.type}_${Date.now()}`,
                type: action.payload.type,
                data: action.payload.data || {},
            });
        },
        closeModal: (state, action) => {
            if (action.payload?.id) {
                state.stack = state.stack.filter((m) => m.id !== action.payload.id);
            } else {
                state.stack.pop();
            }
        },
    },
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;