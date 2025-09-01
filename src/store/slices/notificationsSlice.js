import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Paths } from "@/*/paths.config.js";
import api from "@actions/api.js";

const REDUCER_NAME = 'NOTIFICATIONS';

const ACTIONS = {
    GET_NOTIFICATION: 'GET_NOTIFICATION',
    MARK_AS_READ_NOTIFICATION: 'MARK_AS_READ_NOTIFICATION',
    MARK_ALL_AS_READ_NOTIFICATION: 'MARK_ALL_AS_READ_NOTIFICATION',
    REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
};

const UserNotificationStatusEnum =
        {
            STATUS_NEW: 0,
            STATUS_READ: 1,
            STATUS_DELETED: 2
        }

export const fetchNotifications = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_NOTIFICATION}`,
        async ({offset, limit}) => {
            const response = await api.post(Paths.GetNotifications, {pagination: {offset, limit}});
            if (response.data.status !== 2) {
                throw new Error('Failed to fetch notifications');
            }

            return {...response.data.data, page: Number(offset / limit)};

        }
);

export const markAsReadNotifications = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.MARK_AS_READ_NOTIFICATION}`,
        async ({user_notification_ids}) => {
            const response = await api.post(Paths.MarkAsReadNotifications, {user_notification_ids});
            if (response.data.status !== 2) {
                throw new Error('Failed to mark as read notifications');
            }
            return response.data;

        }
);

export const removeNotifications = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.REMOVE_NOTIFICATION}`,
        async ({user_notification_ids}) => {
            const response = await api.post(Paths.RemoveNotifications, {user_notification_ids});
            if (response.data.status !== 2) {
                throw new Error('Failed to remove notifications');
            }
            return response.data;

        }
);

export const markAllAsReadNotifications = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.MARK_ALL_AS_READ_NOTIFICATION}`,
        async () => {
            const response = await api.post(Paths.MarkAllAsReadNotifications);
            if (response.data.status !== 2) {
                throw new Error('Failed to mark as read all notifications');
            }
        }
);

const notificationsSlice = createSlice({
    name: REDUCER_NAME,
    initialState: {
        notifications: [],
        unread_count: 0,
        total_count: 0,
        loading: false,
    },
    reducers: {
        markAsRead: (state, action) => {
            const notificationId = action.payload;
            const notification = state.notifications.find(n => n.id === notificationId);
            if (notification) {
                notification.read = true;
            }
        },
    },
    extraReducers: (builder) => {
        builder
                .addCase(fetchNotifications.pending, (state) => {
                    state.loading = true;
                })
                .addCase(fetchNotifications.fulfilled, (state, action) => {
                    const {page, list = [], total_count = 0, unread_count = 0} = action.payload || {};
                    const data = list.map(notification => ({...notification, read: notification.status === UserNotificationStatusEnum.STATUS_READ}));

                    state.loading = false;
                    state.notifications = page > 0 ? [...state.notifications, ...data] : data;
                    state.total_count = total_count;
                    state.unread_count = unread_count;
                })
                .addCase(fetchNotifications.rejected, (state) => {
                    state.loading = false;
                });
    },
});

export const {markAsRead} = notificationsSlice.actions;
export default notificationsSlice.reducer;
