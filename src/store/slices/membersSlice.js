import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from "@actions/api.js";
import { Paths } from "@/*/paths.config.js";

const REDUCER_NAME = 'MEMBERS';

const ACTIONS = {
    GET_USER_LIST: 'GET_USER_LIST',
    EDIT_USER: 'EDIT_USER',
    INVITE_USER: 'INVITE_USER',
    CHANGE_MEMBER_STATUS: 'CHANGE_MEMBER_STATUS',
    GET_USER_ROLES: 'GET_USER_ROLES',
    GET_USER_STATUSES: 'GET_USER_STATUSES',
    GET_USER_ACTIVITY_LOGS: 'GET_USER_ACTIVITY_LOGS',
};


export const fetchMembers = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_USER_LIST}`,
        async ({offset, limit, filter}) => {
            const response = await api.post(Paths.GetUserList, {filter, pagination: {offset, limit}});
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch the user list');
            }
            return response.data.data;
        }
);

export const editUser = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.EDIT_USER}`,
        async (data, { rejectWithValue}) => {
            const response = await api.post(Paths.EditUser, data);
            if (response.data.status !== 2) {
                return rejectWithValue(response.data || 'Failed to edit user');
            }
            return response.data.data;
        }
);

export const inviteUser = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.INVITE_USER}`,
        async (data, { rejectWithValue }) => {
            const response = await api.post(Paths.InviteUser, data);
            if (response.data.status !== 2 || (response.data && response.data.error_code)) {
                return rejectWithValue(response.data || 'Failed to invite user');

            }
            return response.data.data;
        }
);

export const changeMemberStatus = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.CHANGE_MEMBER_STATUS}`,
        async (data, { rejectWithValue }) => {
            const response = await api.post(Paths.ChangeMemberStatus, data);
            if (response.data.status !== 2 || (response.data && response.data.error_code)) {
                return rejectWithValue(response.data || 'Failed to change status user');

            }
            return response.data.data;
        }
);

export const fetchUserRoles = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_USER_ROLES}`,
        async () => {
            const response = await api.post(Paths.GetUserRoles);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch user roles');
            }
            return response.data.data;
        }
);

export const fetchUserStatuses = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_USER_STATUSES}`,
        async () => {
            const response = await api.post(Paths.GetUserStatuses);
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch user roles');
            }
            return response.data.data;
        }
);


export const fetchUserActivityLogs = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_USER_ACTIVITY_LOGS}`,
        async ({ offset, limit, filter }) => {
            const response = await api.post(Paths.GetUserActivityLogs, { filter, pagination: { offset, limit } });
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch user activity logs');
            }
            return response.data.data;
        }
);
const initialState = {
    members: {
        list: [],
        total_count: 0,
    },
    roles: {
        list: [],
    },
    statuses: {
        list: [],
    },
    activityLogs: {
        list: [],
        total_count: 0,
    },
};

const membersSlice = createSlice({
    name: REDUCER_NAME,
    initialState,
    reducers: {
        resetState: () => initialState,
    },
    extraReducers: (builder) => {
        builder
                .addCase(fetchMembers.fulfilled, (state, action) => {
                    const { users, total_count } = action.payload;
                    state.members.list = users;
                    state.members.total_count = total_count;
                })
                .addCase(fetchUserStatuses.fulfilled, (state, action) => {
                    state.statuses.list = action.payload.data || action.payload;
                })
                .addCase(fetchUserRoles.fulfilled, (state, action) => {
                    state.roles.list = action.payload.data || action.payload;
                }).addCase(fetchUserActivityLogs.fulfilled, (state, action) => {
                    const { data, totalCount } = action.payload;
                    state.activityLogs.list = data;
                    state.activityLogs.total_count = totalCount;
                })
    },
});
export const { resetState } = membersSlice.actions;
export default membersSlice.reducer;
