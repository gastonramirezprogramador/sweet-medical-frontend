import { createSlice } from '@reduxjs/toolkit';

const loadingSlice = createSlice({
    name: 'loading',
    initialState: {
        counter: 0,
    },
    reducers: {
        startLoading: (state) => {
            state.counter += 1;
        },
        stopLoading: (state) => {
            state.counter = Math.max(0, state.counter - 1);
        },
        resetLoading: (state) => {
            state.counter = 0;
        }
    }
});

export const { startLoading, stopLoading, resetLoading } = loadingSlice.actions;

export const selectIsLoading = (state) => state.loading.counter > 0;

export default loadingSlice.reducer;