import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import "@styles/registration.scss";
import {RoutesEnum} from "@routes/routes.enum.js";
import {useNavigate} from "react-router-dom";
import ReactFlagsSelect from "react-flags-select";
import {finish} from "@actions/registration.js";
import {registrationExpired} from "@actions/actions.js";
import {HeaderRegistration} from "@/*/component/layout/header-registration.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import {GOOGLE_FORM_BASE_URL, GOOGLE_FORM_COMPANY_ENTRY, GOOGLE_FORM_EMAIL_ENTRY} from "@/*/paths.config.js";
import isPaioProject from "@helper/is-paio-project.js";
import isNovatumProject from "@helper/is-novatum-project.js";

export const CompanyData = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showGoogleForm, setShowGoogleForm] = useState(false);
    const [inputs, setInput] = useState({ company_name: '', country_registration: '', country_operation: '', questionnaire_submitted: false});
    const [errors, setErrors] = useState({company_name: false, country_registration: false, country_operation: false});
    const apiError = useSelector((state) => state.registration.loginErrorMessage);
    const sessionId = useSelector((state) => state.registration.sessionId);
    const email = useSelector((state) => state.registration.email);
    const otpConfirmed = useSelector((state) => state.registration.otpConfirmed);
    const isLoading = useSelector((state) => state.registration.isLoading);

    const googleFormUrl = useMemo(() => {
        if (!GOOGLE_FORM_BASE_URL) return;
        const url = new URL(GOOGLE_FORM_BASE_URL);
        if (inputs.company_name && GOOGLE_FORM_COMPANY_ENTRY) {
            url.searchParams.set(GOOGLE_FORM_COMPANY_ENTRY, inputs.company_name); // Replace with your real field ID
        }
        if (email && GOOGLE_FORM_EMAIL_ENTRY) {
            url.searchParams.set(GOOGLE_FORM_EMAIL_ENTRY, email); // Replace with your real field ID
        }
        return url.toString();
    }, [inputs.company_name, email]);

    if (!sessionId ) {
        navigate(RoutesEnum.StartRegistration)
    }
    if (!otpConfirmed ) {
        navigate(RoutesEnum.ConfirmOtpRegistration)
    }

    const isPaio = isPaioProject();
    const isNovatum = isNovatumProject();

    const blockedCountries = useMemo(() => {
        return ['AF', 'BY', 'BW', 'BI', 'KH', 'KP', 'CD', 'ER', 'ET', 'PS', 'GU', 'IR', 'IQ', 'JM', 'LA', 'LB', 'LY', 'YT', 'MM', 'NI', 'MK', 'PK', 'PA', 'PR', 'CU', 'SA', 'SO', 'SS', 'SD', 'SY', 'TN', 'UG', 'VE', 'VI', 'YE', 'RU'];
    }, [])

    const onChange = (e) => {
        setErrors({company_name: false, country_registration: false, country_operation: false});
        setInput({...inputs, [e.target.name]: e.target.value});
    }

    const setCountryOperation = (code) => {
        setErrors({company_name: false, country_registration: false, country_operation: false});
        setInput({...inputs, country_operation: code});
    }
    const setCountryRegistration = (code) => {
        setErrors({company_name: false, country_registration: false, country_operation: false});
        setInput({...inputs, country_registration: code});
    }

    useEffect(() => {
        setErrors({...errors, authenticator_code: apiError});
        // setInput({company_name: '', country_registration: '', country_operation: ''});
    }, [apiError])


    const onDataSend = (e) => {
        e.preventDefault();

        let isCompanyNameError = !inputs.company_name || inputs.company_name.length < 3;
        if (isCompanyNameError || (!inputs.country_registration && !isPaio)  || !inputs.country_operation ) {
            setErrors({company_name: isCompanyNameError, country_registration: !inputs.country_registration && !isPaio, country_operation: !inputs.country_operation});
            return;
        }

        if (isPaio) {
            inputs.country_registration = null;
        }
        dispatch(finish({...inputs, session_id: sessionId})).then((promise) => {
            if (promise === 1404) {
                dispatch(registrationExpired());
                navigate(RoutesEnum.StartRegistration);
            }
            if (promise === 'success') {
                if (isNovatum) {
                    setShowGoogleForm(true);
                    return;
                }
            }
        })
    }

    useEffect(() => {
        if (!showGoogleForm) return;

        const handleMessage = (event) => {
            if (event.data === 'formSubmitted') {
                navigate(RoutesEnum.RegistrationFinish);
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [showGoogleForm]);

    return (
        <main id="content" role="main" className="main registration">
            <div id='wrap'>
                <HeaderRegistration/>
                <div className="container">
                    {!showGoogleForm && (
                    <div className="mx-auto" style={{maxWidth: '400px'}}>
                        <div className="panel">
                            <div className="card-body">
                                <h3 className="panel-heading panel-heading-company-data">Select the country of your Citizenship and the country of your Residency</h3>
                                <form
                                    autoComplete="off"
                                    id="set-password-form"
                                    method="post"
                                    className="js-validate needs-validation login-form"
                                    noValidate=""
                                    onSubmit={onDataSend}
                                >
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signinSrEmail">Company name</label>
                                        <input
                                            autoComplete="off"
                                            type="text"
                                            className={'form-control simple-input form-control-lg ' + (errors.company_name ? 'error-control' : '')}
                                            value={inputs.company_name}
                                            name="company_name"
                                            id="signinSrEmail"
                                            tabIndex="1"
                                            placeholder="Enter company name"
                                            onChange={onChange}
                                        />
                                        {errors.company_name && <span className="invalid-feedback d-block">This value is not valid</span>}
                                    </div>
                                    <div className="form-group react-flags">
                                        <label className="form-label" htmlFor="signinSrEmail">
                                            {isPaio ? "The country of registration" : "The country of residency"}
                                        </label>
                                        <span translate="no">
                                        <ReactFlagsSelect
                                            translate="no"
                                            searchable
                                            selected={inputs.country_operation}
                                            countries={blockedCountries}
                                            blacklistCountries
                                            onSelect={(code) => setCountryOperation(code)}
                                        />
                                        </span>
                                            {errors.country_operation &&
                                                <span className="invalid-feedback d-block">This field is not valid</span>}
                                    </div>
                                    {!isPaio ?
                                    <div className="form-group react-flags" >
                                        <label className="form-label" htmlFor="signinSrEmail">The country of citizenship</label>
                                        <span translate="no">
                                        <ReactFlagsSelect
                                            searchable
                                            selected={inputs.country_registration}
                                            countries={blockedCountries}
                                            blacklistCountries
                                            onSelect={(code) => setCountryRegistration(code)}
                                        />
                                        </span>
                                        {errors.country_registration && <span className="invalid-feedback d-block">This field is not valid</span>}
                                    </div>
                                    : '' }
                                    <div className="d-grid gap-2">
                                        <button disabled={isLoading} id="submit" type="submit" className="btn primary-button btn-lg" tabIndex="5">
                                            {isLoading && <div className="loader"></div>}
                                            {!isLoading && <span>Continue</span>}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    )}
                    {showGoogleForm && (
                        <div id="google-form-container">
                            <iframe
                                id="google-form-frame"
                                src={googleFormUrl}
                                width="640" height="717" frameBorder="0" marginHeight="0" marginWidth="0">loading…
                            </iframe>
                        </div>
                    )}
            </div>
            </div>
            <AppFooter/>
        </main>
    );
};

