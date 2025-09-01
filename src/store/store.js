import thunk from 'redux-thunk'
import { legacy_createStore as createStore, applyMiddleware,combineReducers } from 'redux';

import {loginReducer} from "@reducers/login.js";
import {transactionsReducer} from "@reducers/transactions.js";
import {menuReducer} from "@reducers/menu.js";
import {configReducer} from "@reducers/config.js";
import {profileReducer} from "@reducers/profile.js";
import {dashboardReducer} from "@reducers/dashboard.js";
import {pointsReducer} from "@reducers/points.js";
import {pointKeysReducer} from "@reducers/point-keys.js";
import {merchantsReducer} from "@reducers/merchants.js";
import {registrationReducer} from "@reducers/registration.js";
import {disputesReducer} from "@reducers/disputes.js";
import {reportsReducer} from "@reducers/reports.js";
import {reportsScheduledReducer} from "@reducers/reports-scheduled.js";
import { composeWithDevTools } from "redux-devtools-extension";
import tablesConfigSlice from "@slices/tablesConfigSlice.js";
import notificationsSlice from "@slices/notificationsSlice.js";
import appOptionsSlice from "@slices/appOptionsSlice.js";
import supportChatSlice from "@slices/supportChatSlice.js";
import pointLimitsSlice from "@slices/pointLimitsSlice.js";
import countriesSlice from "@slices/countriesSlice.js";
import membersSlice from "@slices/membersSlice.js";
import {payoutDashboardReducer} from "@reducers/payout-dashboard.js";
import appPayoutOptionsSlice from "@slices/appPayoutOptionsSlice.js";
import {payoutTransactionsReducer} from "@reducers/payout-transactions.js";
import {payoutPointsReducer} from "@reducers/payout-points.js";

const ConfigureStore = () => {
    let initialState = {};
    let authState = {};
    try {
        initialState = sessionStorage.getItem("merchant_portal") ? JSON.parse(sessionStorage.getItem("merchant_portal")) : {};
        authState = localStorage.getItem("merchant_portal_auth") ? JSON.parse(localStorage.getItem("merchant_portal_auth")) : {};
        initialState.login = authState;
    } catch (error) {
        console.log('getError', error)
    }
    const saver = (store) => next => action => {
        const result = next(action);
        const stateToSave = store.getState();
        sessionStorage.setItem("merchant_portal", JSON.stringify({ ...stateToSave }))
        localStorage.setItem("merchant_portal_auth", JSON.stringify({ ...stateToSave.login }))
        return result;
    }
    const rootReducer = combineReducers({
        login: loginReducer,
        transactions: transactionsReducer,
        disputes: disputesReducer,
        reports: reportsReducer,
        reportsScheduled: reportsScheduledReducer,
        menu: menuReducer,
        config: configReducer,
        profile: profileReducer,
        dashboard: dashboardReducer,
        dashboardPayout: payoutDashboardReducer,
        transaction: transactionsReducer,
        payoutTransactions: payoutTransactionsReducer,
        points: pointsReducer,
        payoutPoints: payoutPointsReducer,
        pointKeys: pointKeysReducer,
        merchants: merchantsReducer,
        registration: registrationReducer,
        tableConfig: tablesConfigSlice,
        notifications: notificationsSlice,
        appOptions: appOptionsSlice,
        appPayoutOptionsSlice: appPayoutOptionsSlice,
        supportChat: supportChatSlice,
        pointLimits: pointLimitsSlice,
        countries: countriesSlice,
        members: membersSlice

    });

    return createStore(rootReducer, initialState, composeWithDevTools(applyMiddleware(thunk, saver)));

}

export const store = ConfigureStore();
