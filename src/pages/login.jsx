import {useCallback, useEffect, useState} from "react";
import OtpInput from "react-otp-input";
import {useAuth} from "@context/auth-context.jsx";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {invalidateLoginUserData, successLogout} from "@actions/actions.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {Header} from "@/*/component/layout/header.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import { GoogleReCaptchaProvider, GoogleReCaptcha } from "react-google-recaptcha-v3";
import {RECAPTCHA_KEY} from "@/*/paths.config.js";
import Icon from "@/*/component/ui/icon/icon.jsx";

export const Login = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('refresh');
    const dispatch = useDispatch();
    const [passwordVisible, setPasswordVisible] = useState(false);
    const { t } = useTranslation();
    const [inputs, setInput] = useState({email: "", password: "", authenticator_code: ''});
    const [errors, setErrors] = useState({email: false, password: false, authenticator_code: false});
    const {login} = useAuth();
    const apiError = useSelector((state) => state.login.loginErrorMessage);
    const isLoading = useSelector((state) => state.login.isLoginLoading);

    const [token, setToken] = useState("");
    const [refreshReCaptcha, setRefreshReCaptcha] = useState(false);

    useEffect(() => {
        dispatch(invalidateLoginUserData())
    }, []);

    useEffect(() => {
        setErrors({...errors, email: apiError});
        setInput({email: "", password: "", authenticator_code: ''});
    }, [apiError])

    const onOtpInputChange = (value) => {
        setErrors({email: false, password: false, authenticator_code: false});
        setInput({...inputs, authenticator_code:  value.trim()});
    };

    const onChange = (e) => {
        setErrors({email: false, password: false, authenticator_code: false});
        setInput({...inputs, [e.target.name]:  e.target.value});
    }

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };
    const onLogin = (e) => {
        e.preventDefault();
        if (!inputs.email || !inputs.password || inputs.authenticator_code.length !== 6 ) {
            let emailError = false;
            if (!inputs.email || !String(inputs.email)
                .toLowerCase()
                .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                )) {
                setErrors({...errors, email: true})
                emailError = true;
            }
            setErrors({email: emailError, password: !inputs.password, authenticator_code: inputs.authenticator_code.length !== 6});
            return;
        }
        login({ email: inputs.email, password: inputs.password, authenticator_code: inputs.authenticator_code, recaptcha_token: token})
        setRefreshReCaptcha(!refreshReCaptcha);
    }

    const setTokenFunc = useCallback((token) => {
        setToken(token);
    },[]);

    useEffect(() => {
        dispatch(successLogout());
    }, [dispatch]);

    return (
        <main id="content" role="main" className="main">
            <div id='wrap'>
                <Header/>
                <div className="container">
                <div className="mx-auto" style={{maxWidth: '400px'}}>
                    <div className="panel">
                        <div className="card-body">
                            <h3 className="panel-heading">{t('auth_sign_in_button')}</h3>
                            <div className="panel-heading-helper">{t('auth_sign_in_info')}</div>
                            <form
                                autoComplete="off"
                                id="set-password-form"
                                method="post"
                                action="/user/log-in"
                                className="js-validate needs-validation login-form"
                                noValidate=""
                                onSubmit={onLogin}
                            >
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('auth_email_title')}</label>
                                    <input
                                        autoComplete="off"
                                        type="email"
                                        className={'form-control simple-input form-control-lg ' + (errors.email ? 'error-control' : '')}
                                        value={inputs.email}
                                        name="email"
                                        id="signinSrEmail"
                                        tabIndex="1"
                                        placeholder={t('auth_email_hint')}
                                        aria-label="email@address.com"
                                        onChange={onChange}
                                    />
                                    {errors.email && <span className="invalid-feedback d-block">{ apiError ? apiError : t('auth_sign_email_error')}</span>}
                                </div>
                                <div className="form-group">
                                    <span className="d-flex justify-content-between align-items-center">
                                        <label className="form-label" htmlFor="signupSrPassword">{t('auth_passw_title')}</label>
                                    </span>
                                    <div id="validate-password" className="input-group input-group-merge" data-hs-validation-validate-class="">
                                        <input
                                            autoComplete="off"
                                            type={passwordVisible ? 'text' : 'password'}
                                            className={'form-control simple-input form-control-lg ' + (errors.password ? 'error-control' : '')}
                                            value={inputs.password}
                                            name="password"
                                            id="signupSrPassword"
                                            placeholder={t('auth_password_hint')}
                                            aria-label="10+ characters required"
                                            onChange={onChange}
                                        />
                                        {errors.password && <span className="invalid-feedback d-block">{t('code_error_1413')}</span>}
                                        <a onClick={togglePasswordVisibility} className="password-visibility-toggle">
                                            <Icon name="eye"/>
                                        </a>
                                    </div>
                                    <div className="forgot-placeholder">
                                        <Link className="form-label-link mb-0" to={'/forgot-password'}>{t('auth_passw_forgot_button')}</Link><br/>
                                        <Link className="form-label-link mb-0" to={'/forgot-google-2fa'}>{t('forgot_google_2fa')}</Link>
                                    </div>

                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="authenticatorCode">{t('password_reset_code_title')}</label>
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
                                <div className="d-grid gap-2">
                                    <button disabled={isLoading} id="submit" type="submit" className="btn primary-button btn-lg">
                                        {isLoading && <div className="loader"></div>}
                                        {!isLoading && <span>{t('auth_sign_in_title')}</span>}
                                    </button>
                                </div>
                                <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_KEY}>
                                    <GoogleReCaptcha
                                        className="google-recaptcha-custom-class"
                                        onVerify={setTokenFunc}
                                        refreshReCaptcha={refreshReCaptcha}
                                    />
                                </GoogleReCaptchaProvider>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <AppFooter/>
        </main>
    );
};

