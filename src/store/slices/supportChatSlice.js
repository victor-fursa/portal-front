import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from "@actions/api.js";
import { Paths } from "@/*/paths.config.js";

const REDUCER_NAME = 'SUPPORT_CHAT';

const ACTIONS = {
    GET_LATEST_THREAD: 'GET_LATEST_THREAD',
    START_THREAD: 'START_THREAD',
    REFRESH_MESSAGES: 'REFRESH_MESSAGES',
    MARK_CHAT_AS_SEEN: 'MARK_CHAT_AS_SEEN',
    SEND_MESSAGE: 'SEND_MESSAGE',
    ATTACH_FILE: 'ATTACH_FILE'
};

export const fetchLatestThread = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.GET_LATEST_THREAD}`,
        async () => {
            const response = await api.post(Paths.GetLatestTreadFromSupport);
            if (response.data.status !== 2 || !response.data.data.thread) {
                throw new Error('Failed to fetch the latest thread');
            }
            const { thread, messages, total } = response.data.data;
            return { thread, messages, total };
        }
);

export const startThread = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.START_THREAD}`,
        async ({ text }, { dispatch }) => {
            const response = await api.post(Paths.StartThreadFromSupport, { text });
            if (response.data.status !== 2 || !response.data.data.thread) {
                throw new Error('Failed to start a new thread');
            }
            const { thread } = response.data.data;
            dispatch(refreshMessages({threadId: thread.id}));

            return thread;
        }
);

export const attachNewFile = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.ATTACH_FILE}`,
        async ({ formData }) => {
            const response = await api.post(Paths.UploadImageToSupport, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            if (response.data.status !== 2) {
                throw new Error('Failed to start a new thread');
            }

            return response.data.data.file_id;
        }
);

export const refreshMessages = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.REFRESH_MESSAGES}`,
        async ({ threadId, limit = 10, offset = 0}) => {
            const response = await api.post(
                    Paths.GetTreadFromSupport,
                    { thread_id: threadId, limit, offset}
            );
            if (response.data.status !== 2) {
                throw new Error('Failed to refresh messages');
            }
            return response.data.data;
        }
);

export const markChatAsSeen = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.MARK_CHAT_AS_SEEN}`,
        async ({ threadId }) => {
            const response = await api.post(
                    Paths.MarkAsReadTreadFromSupport,
                    { thread_id: threadId }
            );
            if (response.data.status !== 2) {
                throw new Error('Failed to mark chat as seen');
            }
        }
);

export const sendMessage = createAsyncThunk(
        `${REDUCER_NAME}/${ACTIONS.SEND_MESSAGE}`,
        async ({ threadId, text, file_id }, { dispatch }) => {
            if (!threadId) {
                await dispatch(startThread({ text })).unwrap();
                return;
            }
            const response = await api.post(
                    Paths.SendMessageToSupport,
                    { thread_id: threadId, text, file_id }
            );
            if (response.data.status !== 2) {
                throw new Error('Failed to send message');
            }
            const { thread } = response.data.data;
            dispatch(refreshMessages({threadId: thread.id}));

            return thread;
        }
);


const supportChatSlice = createSlice({
    name: REDUCER_NAME,
    initialState: {
        thread: null,
        supportRequestClosed: null,
        messages: [],
        totalMessages: 0,
        hasMore: false,
        hasNewMessages: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
                .addCase(startThread.fulfilled, (state, action) => {
                    state.thread = action.payload;
                    state.hasNewMessages = false;
                })
                .addCase(fetchLatestThread.rejected, (state, action) => {
                    state.thread = null;
                    state.supportRequestClosed= null;
                    state.messages = [];
                    state.totalMessages =  0;
                    state.hasMore =  false;
                    state.hasNewMessages =  false;
                })
                .addCase(fetchLatestThread.fulfilled, (state, action) => {
                    const { thread, messages, total } = action.payload;
                    state.supportRequestClosed = thread.status === 0;
                    state.thread = thread;

                    state.messages = messages;
                    state.totalMessages = total;
                    state.hasNewMessages = thread.has_new;
                })
                .addCase(refreshMessages.fulfilled, (state, action) => {
                    const { thread, messages, total } = action.payload;
                    state.supportRequestClosed = thread.status === 0;
                    state.thread = thread;

                    if (action.meta.arg.offset > 0) {
                        state.messages = [...state.messages, ...messages];
                    } else {
                        state.messages = messages;
                    }
                    state.totalMessages = total;
                    state.hasNewMessages = thread.has_new;

                })
    },
});

export default supportChatSlice.reducer;
