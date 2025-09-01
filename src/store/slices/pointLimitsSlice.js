import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Paths } from "@/*/paths.config.js";
import api from "@actions/api.js";

const REDUCER_NAME = 'POINT_LIMITS';

const ACTIONS = {
    GET_POINT_LIMITS: 'GET_POINT_LIMITS',
    CREATE_POINT_LIMIT: 'CREATE_POINT_LIMIT',
};


export const fetchPointLimits = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_POINT_LIMITS}`,
        async ({offset, limit}) => {
            const response = await api.post(Paths.GetPointLimits, {pagination: {offset, limit}});
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }

            return response.data;

        }
);

export const createPointLimit = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.CREATE_POINT_LIMIT}`,
        async ({merchant_point_id,allowed_country, amount_single_min,  amount_single_max, amount_day, amount_month, amount_volume, amount_volume_percent}) => {
            const options = {
                merchant_point_id,
                amount_volume: parseFloat(amount_volume),
                amount_volume_percent: parseFloat(amount_volume_percent),
                amount_single_min: parseFloat(amount_single_min),
                amount_single_max: parseFloat(amount_single_max),
                amount_month: parseFloat(amount_month),
                amount_day: parseFloat(amount_day),
                allowed_country: allowed_country && allowed_country.length ? allowed_country.join(',') : null,
            }

            const response = await api.post(Paths.CreatePointLimit, options);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }

            return response.data;

        }
);


const pointLimitsSlice = createSlice({
    name: REDUCER_NAME,
    initialState: {
        data: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
                .addCase(fetchPointLimits.fulfilled, (state, action) => {
                    state.data = action.payload.data;
                })
    },
});

export default pointLimitsSlice.reducer;
