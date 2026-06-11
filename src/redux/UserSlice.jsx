import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    rows: []
}

export const UserSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addRow: (state, action) => {
            state.rows.push(action.payload)
        },
        deleteRows: (state,action) => {
            state.rows = state.rows.filter((_, idx) => idx !== action.payload)
        },
        editRows: (state, action) => {
            const { index, newRow} = action.payload;
            if(state.rows[index]) {
                state.rows[index] = newRow
            }
        },
        resetRows: (state) => {
            state.rows = [];
        }
    }
});

export const userReducer = UserSlice.reducer;
export const {addRow, deleteRows, editRows, resetRows} = UserSlice.actions;
export default UserSlice.reducer;