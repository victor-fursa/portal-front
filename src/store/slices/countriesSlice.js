import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Paths } from "@/*/paths.config.js";
import api from "@actions/api.js";

const REDUCER_NAME = 'COUNTRIES';

const ACTIONS = {
    GET_LIST: 'GET_LIST'
};


export const fetchCountries = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_POINT_LIMITS}`,
        async () => {
            const response = await api.post(Paths.GetCountries);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch countries');
            }
            return response.data;

        }
);


const countriesSlice = createSlice({
    name: REDUCER_NAME,
    initialState: {
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
                .addCase(fetchCountries.fulfilled, (state, action) => {
                    state.data = action.payload.data;
                })
    },
});

export default countriesSlice.reducer;
