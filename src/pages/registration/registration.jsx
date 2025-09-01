import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {registrationExpired, successLogout} from "@actions/actions.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import {startRegistration} from "@actions/registration.js";
import {Link, useNavigate} from "react-router-dom";
import "@styles/registration.scss";
import {HeaderRegistration} from "@/*/component/layout/header-registration.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";

export const Registration = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('refresh');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [inputs, setInput] = useState({email: "", first_name: "", last_name: "", terms_accepted: false});
    const [errors, setErrors] = useState({email: false, first_name: false, last_name: false, terms_accepted: false});
    const apiError = useSelector((state) => state.registration.loginErrorMessage);
    const isLoading = useSelector((state) => state.registration.isLoading);

    useEffect(() => {
        dispatch(registrationExpired())
    }, []);

    useEffect(() => {
        setErrors({...errors, email: apiError});
        setInput({email: "", first_name: "", last_name: "", terms_accepted: false});
    }, [apiError])

    const onChange = (e) => {
        setErrors({email: false, first_name: false, last_name: false, terms_accepted: false});
        if (e.target.name === 'terms_accepted') {
            setInput({...inputs, [e.target.name]: e.target.checked});
        } else {
            setInput({...inputs, [e.target.name]: e.target.value});
        }
    }

    const onRegistrationStart = (e) => {
        e.preventDefault();
        let emailError = false;
        if (!inputs.email || !String(inputs.email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            )) {
            setErrors({...errors, email: true})
            emailError = true;
        }
        let isFirstNameError = !inputs.first_name || inputs.first_name.length < 3;
        let isLastNameError = !inputs.last_name || inputs.last_name.length < 3;
        if (emailError || isFirstNameError || isLastNameError || !inputs.terms_accepted ) {
            setErrors({email: emailError, first_name: isFirstNameError, last_name: isLastNameError, terms_accepted: !inputs.terms_accepted});
            return;
        }
        dispatch(startRegistration(inputs)).then((promise) => {
            if (promise === 'success') {
                navigate(RoutesEnum.ConfirmOtpRegistration);
            }
        })
    }

    useEffect(() => {
        dispatch(successLogout());
    }, [dispatch]);

    return (
        <main id="content" role="main" className="main registration">
            <div id='wrap'>
                <HeaderRegistration/>
                <div className="container">
                <div className="mx-auto" style={{maxWidth: '400px'}}>
                    <div className="panel">
                        <div className="card-body">
                            <h3 className="panel-heading">Let's open your merchant account</h3>
                            <div className="panel-heading-helper">Enter your details below</div>
                            <form
                                autoComplete="off"
                                id="set-password-form"
                                method="post"
                                className="js-validate needs-validation login-form"
                                noValidate=""
                                onSubmit={onRegistrationStart}
                            >
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">Email</label>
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
                                    <label className="form-label" htmlFor="signinSrEmail">First name</label>
                                    <input
                                        autoComplete="off"
                                        type="text"
                                        className={'form-control simple-input form-control-lg ' + (errors.first_name ? 'error-control' : '')}
                                        value={inputs.first_name}
                                        name="first_name"
                                        id="registrationFn"
                                        placeholder="Enter your first name"
                                        tabIndex="2"
                                        onChange={onChange}
                                    />
                                    {errors.first_name && <span className="invalid-feedback d-block">This field is not valid</span>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">Last name</label>
                                    <input
                                        autoComplete="off"
                                        type="text"
                                        className={'form-control simple-input form-control-lg ' + (errors.last_name ? 'error-control' : '')}
                                        value={inputs.last_name}
                                        name="last_name"
                                        id="registrationLn"
                                        tabIndex="3"
                                        placeholder="Enter your last name"
                                        onChange={onChange}
                                    />
                                    {errors.last_name && <span className="invalid-feedback d-block">This field is not valid</span>}
                                </div>
                                <div className="form-group checkbox-group">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="terms_accepted"
                                            className={'form-check-input ' + (errors.terms_accepted ? 'error-control' : '')}
                                            checked={inputs.terms_accepted}
                                            tabIndex="4"
                                            onChange={onChange}
                                        />
                                        By checking this box, you agree to our Privacy Policy.
                                    </label>
                                    {errors.terms_accepted && <span className="invalid-feedback d-block">This field is not valid</span>}
                                </div>
                                <div className="d-grid gap-2">
                                    <button disabled={isLoading} id="submit" type="submit" className="btn primary-button btn-lg" tabIndex="5">
                                        {isLoading && <div className="loader"></div>}
                                        {!isLoading && <span>Register</span>}
                                    </button>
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

