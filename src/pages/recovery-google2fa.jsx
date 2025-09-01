import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import { confirmGoogle2faAction, getQrAction,
} from "@actions/login.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import {useLocation} from 'react-router-dom';
import OtpInput from "react-otp-input";
import {
    invalidateConfirmGoogle2faData,
    invalidateGetQRData,
} from "@actions/actions.js";
import {PROJECT_HEADER} from "@/*/paths.config.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {Header} from "@/*/component/layout/header.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import Button, { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";
import ToastNotification from "@/*/component/ui/toast-notification/toast-notification.jsx";
import { toast } from "react-toastify";



export const RecoveryGoogle2fa = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const secret = queryParams.get('secret');
    const dispatch = useDispatch();
    const {t} = useTranslation()
    const [inputs, setInput] = useState({authenticator_code: ''});
    const [qrCode, setQrCode] = useState(null);
    const [googleAuthenticatorToken, setGoogleAuthenticatorToken] = useState(null);
    const [errors, setErrors] = useState({authenticator_code: false});
    const navigate = useNavigate();
    const isGetQRLoading = useSelector((state) => state.login.isGetQRLoading);
    const apiError = useSelector((state) => state.login.confirmGoogle2FAErrorMessage);
    useEffect(() => {
        dispatch(invalidateConfirmGoogle2faData())
        dispatch(invalidateGetQRData())
    }, []);
    useEffect(() => {
        setErrors({ ...errors, authenticator_code: apiError });
    }, [apiError]);

    const onOtpInputChange = (value) => {
        setErrors({ mismatch: false, authenticator_code: false});
        setInput({...inputs, authenticator_code:  value.trim()});
    };

    const getQrCode = (secret) => {
        dispatch(getQrAction({change_password_token: secret})).then((promise) => {
            if (promise === 'failure') {
                navigate(RoutesEnum.Login);
            } else {
                setQrCode(promise.data.qr_code);
                setGoogleAuthenticatorToken(promise.data.google_authenticator_token);
            }
        })
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(googleAuthenticatorToken).then(() => {
            toast('Copied to Clipboard');
        });
    };

    useEffect(() => {
        getQrCode(secret);
    }, [dispatch]);

    const onConfirmOtp = (e) => {
        e.preventDefault();
        if ( inputs.authenticator_code.length !== 6 ) {
            setErrors({authenticator_code: inputs.authenticator_code.length !== 6});
            return;
        }

        dispatch(confirmGoogle2faAction({change_password_token: secret, authenticator_code: inputs.authenticator_code}))
            .then((promise) => {
            if (promise === 'success') {
                navigate(RoutesEnum.Login);
            }
        })
    }

    return (
        <main id="content" role="main" className="main">
            <div id='wrap'>
                <Header/>
                <div className="container">
                    <div className="mx-auto" style={{maxWidth: '400px'}}>
                        <div className="panel">
                            <div className="card-body">
                                <form
                                    autoComplete="off"
                                    method="post"
                                    className="js-validate needs-validation login-form"
                                    noValidate=""
                                    onSubmit={onConfirmOtp}
                                >
                                    <div className="form-group">
                                        {!isGetQRLoading && qrCode &&
                                            <div className="qr-code">
                                                <img src={qrCode}/>
                                            </div>
                                        }
                                        {!isGetQRLoading && googleAuthenticatorToken && (
                                            <div className="google-authenticator-token d-flex align-items-center">
                                                <div className="authenticator-token">{googleAuthenticatorToken}</div>
                                                <Button onClick={copyToClipboard}
                                                        type={ButtonTypeEnum.Icon}>
                                                    <Icon name="copy" size={24}/>
                                                </Button>
                                            </div>
                                        )}
                                        <div className="form-group">
                                            <label className="form-label"
                                                   htmlFor="authenticatorCode">{t('password_reset_code_title')}</label>
                                            <div className="input-group input-group-merge"
                                                 data-hs-validation-validate-class="">
                                                <OtpInput
                                                    value={inputs.authenticator_code}
                                                    onChange={onOtpInputChange}
                                                    numInputs={6}
                                                    error={errors.authenticator_code}
                                                    containerStyle='input-group'
                                                    inputStyle={`digit-input form-control ${errors.authenticator_code ? 'error-control' : ''}`}
                                                    placeholder='000000'
                                                    renderInput={(props) => <input {...props} />}
                                                />
                                            </div>

                                            {errors.authenticator_code && <span
                                                className="invalid-feedback d-block">{errors.authenticator_code}</span>}
                                        </div>
                                        <div className="d-grid gap-2 ">
                                            <button
                                                disabled={ isGetQRLoading }
                                                id="submit" type="submit" className="btn primary-button btn-lg">
                                                { isGetQRLoading &&
                                                    <div className="loader"></div>}
                                                {!isGetQRLoading &&
                                                    <span>{t('confirm')}</span>}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AppFooter/>
            <ToastNotification />
        </main>
    );
};