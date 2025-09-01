import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {
    getQrAction,
    setNewPasswordAction
} from "@actions/login.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import { useLocation } from 'react-router-dom';
import OtpInput from "react-otp-input";
import {invalidateGetQRData, invalidateSetNewPasswordData} from "@actions/actions.js";
import {PROJECT_HEADER} from "@/*/paths.config.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {Header} from "@/*/component/layout/header.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import Button, { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";
import { toast } from "react-toastify";
import ToastNotification from "@/*/component/ui/toast-notification/toast-notification.jsx";

export const SetNewPassword = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const secret = queryParams.get('secret');
    const dispatch = useDispatch();
    const { t } = useTranslation()
    const [inputs, setInput] = useState({password: "", confirm_password: "", authenticator_code: ''});
    const [rules, setRules] = useState({length: false, digit:false, specChar: false, lowerCase: false, upperCase: false});
    const [qrCode, setQrCode] = useState(null);
    const [googleAuthenticatorToken, setGoogleAuthenticatorToken] = useState(null);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [passwordConfirmVisible, setPasswordConfirmVisible] = useState(false);
    const [errors, setErrors] = useState({confirm_password: false, mismatch: false, authenticator_code: false});
    const [isTokenExpired, setIsTokenExpired] = useState(false);
    const navigate = useNavigate();
    const isSetNewPasswordLoading = useSelector((state) => state.login.isSetNewPasswordLoading);
    const setNewPasswordErrorMessage = useSelector((state) => state.login.setNewPasswordErrorMessage);
    const isGetQRLoading = useSelector((state) => state.login.isGetQRLoading);
    const getQRErrorMessage = useSelector((state) => state.login.getQRErrorMessage);

    useEffect(() => {
        dispatch(invalidateSetNewPasswordData());
        dispatch(invalidateGetQRData());
    }, []);

    useEffect(() => {
        setErrors({...errors, password: setNewPasswordErrorMessage});
    }, [setNewPasswordErrorMessage]);

    useEffect(() => {
        setErrors({...errors, password: getQRErrorMessage});
    }, [getQRErrorMessage]);

    const  getQrCode = (secret) => {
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

    const onOtpInputChange = (value) => {
        setErrors({password: false, mismatch: false, authenticator_code: false});
        setInput({...inputs, authenticator_code:  value.trim()});
    };

    const onChange = (e) => {
        setIsTokenExpired(false);
        setErrors({password: false, confirm_password: false, mismatch: false, authenticator_code: false});
        setInput({...inputs, [e.target.name]: e.target.value});
        if (e.target.name === 'password') {
            setRules({
                length: e.target.value.length >= 12,
                specChar: /[^a-zA-Z0-9]/.test(e.target.value),
                digit: /[0-9]/.test(e.target.value),
                lowerCase: /[a-z]/.test(e.target.value),
                upperCase: /[A-Z]/.test(e.target.value)
            })
        }
    }

    const isRulesFullfiled = (obj) => {
        for (const key in obj) {
            if (!obj[key]) {
                return false;
            }
        }
        return true;
    }

    const onPasswordSet = (e) => {
        e.preventDefault();
        if (!inputs.password || !inputs.confirm_password || inputs.password !== inputs.confirm_password ||  inputs.authenticator_code.length !== 6 ) {
            setErrors({password: !inputs.password, confirm_password: !inputs.confirm_password, mismatch: inputs.password !== inputs.confirm_password, authenticator_code: inputs.authenticator_code.length !== 6});
            return;
        }

        dispatch(setNewPasswordAction({change_password_token: secret, password: inputs.password, authenticator_code: inputs.authenticator_code})).then((promise) => {
            if (promise === 'success') {
                navigate(RoutesEnum.Login);
            } else {
                setIsTokenExpired(true);
            }
        })
    }

    useEffect(() => {
        getQrCode(secret);
    }, [dispatch]);

    return (
        <main id="content" role="main" className="main">
            <div id='wrap'>
                <Header/>
                <div className="container">
                <div className="mx-auto" style={{maxWidth: '400px'}}>
                    <div className="panel">
                        <div className="card-body">
                            <h3 className="panel-heading">Set your password</h3>
                            <form
                                autoComplete="off"
                                id="set-password-form"
                                method="post"
                                action="/user/log-in"
                                className="js-validate needs-validation login-form"
                                noValidate=""
                                onSubmit={onPasswordSet}
                            >
                                <div className="form-group">
                                    <span className="d-flex justify-content-between align-items-center">
                                        <label className="form-label" htmlFor="signupSrPassword">{t('password_new_password')}</label>
                                    </span>
                                    <div id="validate-password" className="input-group input-group-merge"
                                         data-hs-validation-validate-class="">
                                        <input
                                                autoComplete="off"
                                                type={passwordVisible ? 'text' : 'password'}
                                                className={'form-control simple-input form-control-lg ' + (errors.password || isTokenExpired ? 'error-control' : '')}
                                                name="password"
                                                id="signupSrPassword"
                                                placeholder={t('auth_password_hint')}
                                                aria-label="10+ characters required"
                                                required=""
                                                onChange={onChange}
                                        />

                                        <a onClick={() => {
                                            setPasswordVisible(!passwordVisible)}}
                                           className="password-visibility-toggle">
                                            <Icon name="eye"/>
                                        </a>
                                    </div>
                                    {(errors.password || isTokenExpired) &&
                                            <span className={"invalid-feedback d-block"}>{setNewPasswordErrorMessage ? setNewPasswordErrorMessage : getQRErrorMessage ? getQRErrorMessage : t('code_error_1412')}</span>}
                                </div>
                                <div className="panel ">
                                    <div className="panel-body panel-rules">
                                        <div className="set-password-validation-title">{t('password_new_should_contain')}</div>
                                        <div className="set-password-rule">
                                            <div>{t('password_new_info1')}</div>
                                            {rules.length ? <img src='/icons/ok.svg' alt='ok'/> : <img src='/icons/fail.svg' alt='fail'/>}
                                        </div>
                                        <div className="set-password-rule">
                                            <div>{t('password_new_info2')}</div>
                                            {rules.digit ? <img src='/icons/ok.svg' alt='ok'/> : <img src='/icons/fail.svg' alt='fail'/>}
                                        </div>
                                        <div className="set-password-rule">
                                            <div>{t('password_new_info3')}</div>
                                            {rules.specChar ? <img src='/icons/ok.svg' alt='ok'/> : <img src='/icons/fail.svg' alt='fail'/>}
                                        </div>
                                        <div className="set-password-rule">
                                            <div>{t('password_new_info4')}</div>
                                            {rules.lowerCase ? <img src='/icons/ok.svg' alt='ok'/> : <img src='/icons/fail.svg' alt='fail'/>}
                                        </div>
                                        <div className="set-password-rule">
                                            <div>{t('password_new_info5')}</div>
                                            {rules.upperCase ? <img src='/icons/ok.svg' alt='ok'/> : <img src='/icons/fail.svg' alt='fail'/>}
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <span className="d-flex justify-content-between align-items-center">
                                        <label className="form-label" htmlFor="signupSrPassword">{t('password_new_confirm_password')}</label>
                                    </span>
                                    <div id="validate-password" className="input-group input-group-merge"
                                         data-hs-validation-validate-class="">
                                        <input
                                                autoComplete="off"
                                                type={passwordConfirmVisible ? 'text' : 'password'}
                                                className={'form-control simple-input form-control-lg ' + (errors.confirm_password || errors.mismatch ? 'error-control' : '')}
                                                name="confirm_password"
                                                id="confirm_password"
                                                placeholder={t('auth_password_hint')}
                                                aria-label="10+ characters required"
                                                required=""
                                                onChange={onChange}
                                        />
                                        <a onClick={() => {
                                            setPasswordConfirmVisible(!passwordConfirmVisible)
                                        }}
                                           className="password-visibility-toggle">
                                            <Icon name="eye"/>
                                        </a>
                                    </div>
                                    {(errors.mismatch) &&
                                            <span className={"invalid-feedback  d-block"}>{t('password_new_match_error')}</span>}
                                </div>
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
                                    <div className="input-group input-group-merge" data-hs-validation-validate-class="">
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
                                    {errors.authenticator_code && <span className="invalid-feedback d-block">{t('auth_sign_code_error')}</span>}
                                </div>
                                <div className="d-grid gap-2 ">
                                    <button disabled={isSetNewPasswordLoading || isGetQRLoading || !isRulesFullfiled(rules)} id="submit" type="submit" className="btn primary-button btn-lg">
                                        {isSetNewPasswordLoading || isGetQRLoading && <div className="loader"></div>}
                                        {!isSetNewPasswordLoading && !isGetQRLoading && <span>{t('password_new_confirm_button')}</span>}
                                    </button>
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

