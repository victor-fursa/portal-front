import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from "@actions/api.js";
import { Paths } from "@/*/paths.config.js";

const REDUCER_NAME = 'TABLE_CONFIG';

const ACTIONS = {
    UPDATE_COLUMNS: 'UPDATE_COLUMNS',
};

export const updateColumns = createAsyncThunk(`${REDUCER_NAME}/${ACTIONS.UPDATE_COLUMNS}`, async (_, {getState}) => {
    const state = getState();
    await api.post(Paths.UpdateTableConfig, { tables_config: JSON.stringify(state.tableConfig) });
});

const tablesConfigSlice = createSlice({
    name: 'TABLE_CONFIG',
    initialState: {},
    reducers: {
        setInitialTableConfigState: (state, action) => {
            return {
                ...state,
                ...JSON.parse(action.payload.tablesConfig) || {}
            };
        },
        updateTableConfig: (state, action) => {
            return {
                ...state,
                ...action.payload
            };
        },
        resetState: () => {
            return {};
        },
        toggleColumn: (state, action) => {
            const { storageTableKey, columnId } = action.payload;
            const tableConfig = state[storageTableKey];
            if (tableConfig) {
                const column = tableConfig.find(col => col.id === columnId);
                if (column) column.visible = !column.visible;
            }
        },
    },
    // extraReducers: (builder) => {
    //     builder.addCase(updateColumns.fulfilled, (state, action) => {
    //         return {};
    //     });
    // },
});

export const { toggleColumn, setInitialTableConfigState, updateTableConfig,resetState } = tablesConfigSlice.actions;
export default tablesConfigSlice.reducer;