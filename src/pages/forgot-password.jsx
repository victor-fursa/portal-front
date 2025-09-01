import {useEffect, useState} from "react";
import OtpInput from "react-otp-input";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {invalidateForgotData} from "@actions/actions.js";
import {forgotAction} from "@actions/login.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {Header} from "@/*/component/layout/header.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";

export const ForgotPassword = () => {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const [inputs, setInput] = useState({email: "", authenticator_code: ''});
    const [errors, setErrors] = useState({email: false, authenticator_code: false});
    const navigate = useNavigate();
    const apiError = useSelector((state) => state.login.forgotPasswordErrorMessage);
    const isLoading = useSelector((state) => state.login.isForgotPasswordLoading);

    useEffect(() => {
        dispatch(invalidateForgotData())
    }, []);

    useEffect(() => {
        setErrors({...errors, email: apiError});
    }, [apiError])

    const onOtpInputChange = (value) => {
        setErrors({email: false, authenticator_code: false});
        setInput({...inputs, authenticator_code:  value.trim()});
    };

    const onChange = (e) => {
        setErrors({email: false, authenticator_code: false});
        setInput({...inputs, [e.target.name]: e.target.value});
    }
    const onPasswordRecover = (e) => {
        e.preventDefault();
        if (!inputs.email || inputs.authenticator_code.length !== 6 ) {
            let emailError = false;
            if (!inputs.email || !String(inputs.email)
                .toLowerCase()
                .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                )) {
                setErrors({...errors, email: true})
                emailError = true;
            }
            setErrors({email: emailError, authenticator_code: inputs.authenticator_code.length !== 6});
            return;
        }

        dispatch(forgotAction({ email: inputs.email, authenticator_code: inputs.authenticator_code})).then((promise) => {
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
                            <h3 className="panel-heading">{t('password_reset_title')}</h3>
                            <div className="panel-heading-helper">{t('password_reset_info')}</div>
                            <form
                                autoComplete="off"
                                id="set-password-form"
                                method="post"
                                action="/user/log-in"
                                className="js-validate needs-validation login-form"
                                noValidate=""
                                onSubmit={onPasswordRecover}
                            >
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('auth_email_title')}</label>
                                    <input
                                        autoComplete="off"
                                        type="email"
                                        className={'form-control simple-input form-control-lg ' + (errors.email ? 'error-control' : '')}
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
                                <div className="d-grid gap-2 ">
                                    <button disabled={isLoading} id="submit" type="submit" className="btn primary-button btn-lg">
                                        {isLoading && <div className="loader"></div>}
                                        {!isLoading && <span>{t('password_reset_button')}</span>}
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
            <AppFooter/>
        </main>
    );
};

