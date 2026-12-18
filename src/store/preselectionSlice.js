import { createSlice } from "@reduxjs/toolkit";

const preselectionSlice =  createSlice({
    name: "preselection",
    initialState: {
        preselectedAppointments: [],
        isDrawerOpen: false,
    },
    reducers: {
        //cargar los turnos guardados del localStorage
        hydratePreselection: (state, action) => {
            state.preselectedAppointments = action.payload;
        },

        addAppointment: (state, action) => {
            const newAppointment = action.payload;
            
            const alreadyExists = state.preselectedAppointments.some(
                (t) => t.id === newAppointment.id
            );

            if (!alreadyExists) {
                state.preselectedAppointments.push(newAppointment);
            }
        },
        
        deleteAppointment: (state, action) => {
            const idEliminar = action.payload;
            state.preselectedAppointments = state.preselectedAppointments.filter(
                (t) => t.id !== idEliminar
            );
        },
        

        setDrawerOpen: (state, action) => {
            state.isDrawerOpen = action.payload;
        },

    }
});

export const { hydratePreselection, addAppointment, deleteAppointment, setDrawerOpen } = preselectionSlice.actions;
export default preselectionSlice.reducer;