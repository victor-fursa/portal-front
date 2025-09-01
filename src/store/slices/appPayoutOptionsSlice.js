import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Paths } from "@/*/paths.config.js";
import api from "@actions/api.js";

const REDUCER_NAME = 'APP_PAYOUT_OPTIONS';

const ACTIONS = {
    GET_PAYOUT_BANK_OPTIONS: 'GET_PAYOUT_BANK_OPTIONS',
    GET_PAYOUT_COUNTRIES_OPTIONS: 'GET_PAYOUT_COUNTRIES_OPTIONS',
    GET_PAYOUT_CURRENCIES_OPTIONS: 'GET_PAYOUT_CURRENCIES_OPTIONS',
};

export const fetchBankOptions = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_PAYOUT_BANK_OPTIONS}`,
        async () => {
            const response = await api.post(Paths.GetPayoutsBankOptions);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }
            return response.data;

        }
);

export const fetchCountriesOptions = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_PAYOUT_COUNTRIES_OPTIONS}`,
        async () => {
            const response = await api.post(Paths.GetPayoutsCountriesOptions);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }
            return response.data;

        }
);

export const fetchCurrenciesOptions = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_PAYOUT_CURRENCIES_OPTIONS}`,
        async () => {
            const response = await api.post(Paths.GetPayoutsCurrenciesOptions);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }
            return response.data;

        }
);


const appPayoutsOptionsSlice = createSlice({
    name: REDUCER_NAME,
    initialState: {
        countries: [],
        banks: [],
        currencies: [],
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
                .addCase(fetchBankOptions.fulfilled, (state, action) => {
                    state.banks = action.payload.data;

                })
                .addCase(fetchCountriesOptions.fulfilled, (state, action) => {
                    state.countries = action.payload.data;

                })
                .addCase(fetchCurrenciesOptions.fulfilled, (state, action) => {
                    state.currencies = action.payload.data;

                })
    },
});

export default appPayoutsOptionsSlice.reducer;
