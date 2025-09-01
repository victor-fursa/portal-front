import {createBrowserRouter, createRoutesFromElements, Route, Navigate} from "react-router-dom";
import {Login} from "@pages/login.jsx";
import {Home} from "@pages/home.jsx";
import {Layout} from "@layouts/layout.jsx";
import {Transactions} from "@pages/transactions/transactions.jsx";
import {ProtectedLayout} from "@layouts/protected.jsx";
import {AuthLayout} from "@layouts/auth.jsx";
import {RoutesEnum} from "@routes/routes.enum.js";
import {TransactionDetails} from "@pages/transaction-details.jsx";
import {Points} from "@pages/points.jsx";
import {PointDetails} from "@pages/point-details.jsx";
import {PointCreateAccessToken} from "@pages/point-create-access-token.jsx";
import {PointKeys} from "@pages/point-keys.jsx";
import {PointKeyDetails} from "@pages/point-key-details.jsx";
import {PointKeyDetailsUpdate} from "@pages/point-key-details-update.jsx";
import {Documents} from "@pages/documents.jsx";
import {Support} from "@pages/support.jsx";
import {ForgotPassword} from "@pages/forgot-password.jsx";
import {ForgotGoogle2fa} from "@pages/forgot-google2fa.jsx";
import {RecoveryGoogle2fa} from "@pages/recovery-google2fa.jsx";
import {SetPassword} from "@pages/set-password.jsx";
import {SetNewPassword} from "@pages/set-new-password.jsx";
import {ErrorBoundary} from "../error-boundary.jsx";
import {Registration} from "@pages/registration/registration.jsx";
import {ConfirmEmail} from "@pages/registration/confirm-email.jsx";
import {CompanyData} from "@pages/registration/company-data.jsx";
import {Finish} from "@pages/registration/finish.jsx";
import {MerchantProfile} from "@pages/merchant-profile.jsx";
import {RegistrationLayout} from "@layouts/registration.jsx";
import {Disputes} from "@pages/disputes.jsx";
import {Reports} from "@pages/reports.jsx";
import { Members } from "@pages/members/members.jsx";
import { Limits } from "@pages/limits/limits.jsx";
import { ActivityLogs } from "@pages/activity-logs/activity-logs.jsx";
import { Roles } from "@pages/roles/roles.jsx";
import {FakeGoogleFormThankYou} from "@pages/registration/fake-google-thank-you.jsx";
import {PermissionsLayout} from "@layouts/permission.jsx";
import {PayoutDashboard} from "@pages/payout/dashboard.jsx";
import {PayoutTransactions} from "@pages/payout/payout-transactions/payout-transactions.jsx";
import {PayoutPoints} from "@pages/payout/payout-points/payout-points.jsx";
import {PayoutPointDetails} from "@pages/payout/payout-points/payout-point-details.jsx";
import {Documentation} from "@pages/documentation/documentation.jsx";

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route
            element={<AuthLayout />}
            errorElement={<ErrorBoundary />}
        >
            <Route element={<Layout />}>
                <Route path={RoutesEnum.Login} element={<Login />} />
                <Route path={RoutesEnum.ForgotPassword} element={<ForgotPassword />} />
                <Route path={RoutesEnum.ForgotGoogle2fa} element={<ForgotGoogle2fa />} />
                <Route path={RoutesEnum.RecoveryGoogle2fa} element={<RecoveryGoogle2fa />} />
                <Route path={RoutesEnum.SetPassword} element={<SetPassword />} />
                <Route path={RoutesEnum.SetNewPassword} element={<SetNewPassword />} />
                <Route element={<RegistrationLayout />}>
                    <Route path={RoutesEnum.StartRegistration} element={<Registration />} />
                    <Route path={RoutesEnum.ConfirmOtpRegistration} element={<ConfirmEmail />} />
                    <Route path={RoutesEnum.CompanyDataRegistration} element={<CompanyData />} />
                    <Route path={RoutesEnum.RegistrationFinish} element={<Finish />} />
                    <Route path={RoutesEnum.FakeGoogleThankYou} element={<FakeGoogleFormThankYou />} />
                </Route>
            </Route>

            <Route path={RoutesEnum.Home} element={<ProtectedLayout />}>
                <Route element={<PermissionsLayout />}>
                    <Route path={RoutesEnum.Home} element={<Home />} />
                    <Route path={RoutesEnum.PayoutDashboard} element={<PayoutDashboard />} />
                    <Route path={RoutesEnum.PayoutTransactions} element={<PayoutTransactions />} />
                    <Route path={RoutesEnum.PayoutPoints} element={<PayoutPoints />} />
                    <Route path={RoutesEnum.PayoutPointsDetails} element={<PayoutPointDetails />} />
                    <Route path={RoutesEnum.Transactions} element={<Transactions />} />
                    <Route path={RoutesEnum.TransactionDetail} element={<TransactionDetails />} />
                    <Route path={RoutesEnum.Disputes} element={<Disputes />} />
                    <Route path={RoutesEnum.Reports} element={<Reports />} />
                    <Route path={RoutesEnum.Points} element={<Points />} />
                    <Route path={RoutesEnum.PointDetails} element={<PointDetails />} />
                    <Route path={RoutesEnum.PointCreateAccessToken} element={<PointCreateAccessToken />} />
                    <Route path={RoutesEnum.PointKeys} element={<PointKeys />} />
                    <Route path={RoutesEnum.PointKeyDetails} element={<PointKeyDetails />} />
                    <Route path={RoutesEnum.PointKeyCreate} element={<PointKeyDetailsUpdate />} />
                    <Route path={RoutesEnum.PointKeyUpdate} element={<PointKeyDetailsUpdate />} />
                    <Route path={RoutesEnum.Documents} element={<Documents />} />
                    <Route path={RoutesEnum.Support} element={<Support />} />
                    <Route path={RoutesEnum.Profile} element={<MerchantProfile />} />
                    <Route path={RoutesEnum.Members} element={<Members />} />
                    <Route path={RoutesEnum.ActivityLogs} element={<ActivityLogs />} />
                    <Route path={RoutesEnum.Roles} element={<Roles />} />
                    <Route path={RoutesEnum.Limits} element={<Limits />} />
                </Route>
            </Route>

            <Route path="/user/log-in" element={<Navigate to="/" replace />} />
            <Route path={RoutesEnum.Documentation} element={<Documentation />} />
        </Route>
    )
);
