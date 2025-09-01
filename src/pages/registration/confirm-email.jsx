import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import "@styles/registration.scss";
import {RoutesEnum} from "@routes/routes.enum.js";
import {checkOtp, resendOtp} from "@actions/registration.js";
import {Link, useNavigate} from "react-router-dom";
import OtpInput from "react-otp-input";
import moment from "moment";
import {registrationExpired} from "@actions/actions.js";
import {HeaderRegistration} from "@/*/component/layout/header-registration.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";

export const ConfirmEmail = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [inputs, setInput] = useState({ authenticator_code: ''});
    const [errors, setErrors] = useState({authenticator_code: false});
    const apiError = useSelector((state) => state.registration.loginErrorMessage);
    const sessionId = useSelector((state) => state.registration.sessionId);
    const email = useSelector((state) => state.registration.email);
    const otpSendAt = useSelector((state) => state.registration.otpSendAt);

    if (!sessionId) {
        navigate(RoutesEnum.StartRegistration)
    }

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        if (otpSendAt) {
            const targetTime = otpSendAt + 120; // Countdown target is start time + 120 seconds

            const updateRemainingTime = () => {
                const currentTime = moment().unix()
                const timeLeft = targetTime - currentTime;
                setSeconds(timeLeft > 0 ? timeLeft : 0); // Ensure remaining time does not go below 0
            };

            const timer = setInterval(updateRemainingTime, 1000);

            return () => clearInterval(timer);
        }
    }, [otpSendAt]);

    const minutes = Math.floor(seconds / 60);
    const displaySeconds = seconds % 60;
    // Format time as MM:SS
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(displaySeconds).padStart(2, '0')}`;

    useEffect(() => {
        setErrors({...errors, authenticator_code: apiError});
        setInput({authenticator_code: ''});
    }, [apiError])


    const onOtpInputChange = (value) => {
        setErrors({authenticator_code: false});
        setInput({...inputs, authenticator_code:  value.trim()});
        if (value.trim().length == 6) {
            dispatch(checkOtp({'session_id': sessionId, 'otp': value.trim()})).then((promise) => {
                if (promise === 1404) {
                    dispatch(registrationExpired());
                    navigate(RoutesEnum.StartRegistration);
                }
                if (promise === 'success') {
                    navigate(RoutesEnum.CompanyDataRegistration);
                }
            })
        }
    };

    const requestResendOtp = (sessionId) => {
        dispatch(resendOtp({'session_id': sessionId})).then((promise) => {
            if (promise === 1404) {
                dispatch(registrationExpired());
                navigate(RoutesEnum.StartRegistration);
            }
        })
    }


    return (
        <main id="content" role="main" className="main registration">
            <div id='wrap'>
                <HeaderRegistration/>
                <div className="container">
                <div className="mx-auto" style={{maxWidth: '400px'}}>
                    <div className="panel">
                        <div className="card-body">
                            <h3 className="panel-heading">We sent  a code to your email</h3>
                            <div className="panel-heading-helper">Enter the code that was sent to the email
                                <br/>
                                <span className='panel-heading-helper-address'>{email}</span>
                            </div>
                            <form
                                autoComplete="off"
                                id="set-password-form"
                                method="post"
                                className="js-validate needs-validation login-form"
                                noValidate=""
                            >
                                <div className="form-group">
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
                                    {errors.authenticator_code && <span className="invalid-feedback d-block">Invalid code</span>}
                                </div>
                                <div className="form-group">
                                    {(seconds > 0) ? (
                                    <div className='countdown-timer'>
                                       Resend code in {formattedTime}
                                    </div>)
                                    :
                                    (<div className='countdown-timer cursor-pointer' onClick={() => requestResendOtp(sessionId)}>
                                        Resend code
                                    </div>)
                                    }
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

