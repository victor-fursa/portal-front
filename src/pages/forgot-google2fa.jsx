import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    getQRPending,
    invalidateGoogle2faData,
} from "@actions/actions.js";
import { Header } from "@/*/component/layout/header.jsx";
import { AppFooter } from "@/*/component/layout/footer.jsx";
import {
    recoveryGoogle2FAAction,
} from "@actions/login.js";

export const ForgotGoogle2fa = () => {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const [inputs, setInput] = useState({ email: "", password: "", });
    const [errors, setErrors] = useState({ email: false, password: false, });
    // const [qrCode, setQrCode] = useState(null);
    const [message, setMessage] = useState(null);


    const apiError = useSelector((state) => state.login.recoveryGoogle2FAErrorMessage);
    useEffect(() => {
        dispatch(invalidateGoogle2faData())
    }, []);
    useEffect(() => {
        setErrors({ ...errors, email: apiError });
    }, [apiError]);

    const onChange = (e) => {
        setErrors({ email: false, password: false });
        setInput({ ...inputs, [e.target.name]: e.target.value });
    };

    const onGoogle2FARecover = (e) => {
        setMessage(null);
        e.preventDefault();
        dispatch(getQRPending());
        if (!inputs.email || !inputs.password) {
            let emailError = false;
            if (!inputs.email || !String(inputs.email)
                .toLowerCase()
                .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                )) {
                setErrors({...errors, email: true})
                emailError = true;
            }

            setErrors({email: emailError, password: !inputs.password });
            return;
        }
        dispatch(recoveryGoogle2FAAction({ email: inputs.email, password: inputs.password }))
            .then((promise) => {
                if (promise && promise.message) {
                    setMessage(promise.message);
                    setInput({ email: "", password: "" });
                }
            });
    }

    return (
        <main id="content" role="main" className="main">
            <div id='wrap'>
                <Header />
                <div className="container">
                    <div className="mx-auto" style={{ maxWidth: '400px' }}>
                        <div className="panel">
                            <div className="card-body">
                                <h3 className="panel-heading">{t('recovery_google_2fa_title')}</h3>
                                <div className="panel-heading-helper">{t('recovery_google_2fa_info')}</div>
                                <form
                                    autoComplete="off"
                                    id="google-2fa-recovery"
                                    method="post"
                                    className="js-validate needs-validation login-form"
                                    noValidate=""
                                    onSubmit={onGoogle2FARecover}
                                >
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signinSrEmail">{t('auth_email_title')}</label>
                                        <input
                                            autoComplete="off"
                                            type="email"
                                            value={inputs.email}
                                            className={'form-control simple-input form-control-lg ' + (errors.email ? 'error-control' : '')}
                                            name="email"
                                            id="signinSrEmail"
                                            tabIndex="1"
                                            placeholder={t('auth_email_hint')}
                                            aria-label="email@address.com"
                                            onChange={onChange}
                                        />
                                        {errors.email && <span className="invalid-feedback d-block">{apiError ? apiError : t('auth_sign_email_error')}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signupSrPassword">{t('password')}</label>
                                        <input
                                            autoComplete="off"
                                            type='password'
                                            value={inputs.password}
                                            className={'form-control simple-input form-control-lg ' + (errors.password ? 'error-control' : '')}
                                            name="password"
                                            id="signupSrPassword"
                                            placeholder={t('auth_password_hint')}
                                            aria-label="10+ characters required"
                                            required=""
                                            onChange={onChange}
                                        />
                                        {errors.password && <span className={"invalid-feedback d-block"}>{t('code_error_1412')}</span>}
                                    </div>

                                    {message && <div className="form-group">
                                        <p> {message} </p>
                                    </div>
                                    }
                                    <div className="d-grid gap-2 ">
                                        <button id="submit" type="submit" className="btn primary-button btn-lg">
                                            <span>{t('submit')}</span>
                                        </button>
                                    </div>
                                    <div className="d-grid gap-2 navigate-button">
                                        <Link to={'/login'}><div>Back to login</div></Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AppFooter />
        </main>
    );
};