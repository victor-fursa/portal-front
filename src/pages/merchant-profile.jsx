import {useEffect, useMemo, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import "react-datetime/css/react-datetime.css";
import {profileAction} from "@actions/profile.js";
import "@styles/merchant-profile.scss";
import {Link, useNavigate} from "react-router-dom";
import ReactFlagsSelect from "react-flags-select";
import {RoutesEnum} from "@routes/routes.enum.js";
import {verificationGetLink} from "@actions/verification-get-link.js";
import {successLogout} from "@actions/actions.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {
    GOOGLE_FORM_BASE_URL,
    GOOGLE_FORM_COMPANY_ENTRY,
    GOOGLE_FORM_EMAIL_ENTRY,
    IS_SUMSUB_ENABLED
} from "@/*/paths.config.js";
import isPaioProject from "@helper/is-paio-project.js";
import isNovatumProject from "@helper/is-novatum-project.js";
import isMyauPayProject from "@helper/is-myaupay-project.js";
import {userConfirmQuestionnaire} from "@actions/user-confirm-questionnaire.js";

export const MerchantProfile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showGoogleForm, setShowGoogleForm] = useState(false);
    const profileData = useSelector((state) => state.profile.profile);
    const isLoading = useSelector((state) => state.profile.isLoading);
    const isVerificationPresent = isFinsteeProject() || isPaioProject() || isNovatumProject() || isMyauPayProject();
    const isQuestionnaireRequired = isNovatumProject();

    const googleFormUrl = useMemo(() => {
        if (!GOOGLE_FORM_BASE_URL) return;
        const url = new URL(GOOGLE_FORM_BASE_URL);
        if (profileData.company_name && GOOGLE_FORM_COMPANY_ENTRY) {
            url.searchParams.set(GOOGLE_FORM_COMPANY_ENTRY, profileData.company_name); // Replace with your real field ID
        }
        if (profileData.email && GOOGLE_FORM_EMAIL_ENTRY) {
            url.searchParams.set(GOOGLE_FORM_EMAIL_ENTRY, profileData.email); // Replace with your real field ID
        }
        return url.toString();
    }, [profileData]);

    const getVerificationLink = async () => {
        const result = await dispatch(verificationGetLink());
        if (result.data.status == 2) {
            window.open(result.data.data.url, '_blank');
        }
    }

    const resetPassword = () => {
        dispatch(successLogout());
        navigate(RoutesEnum.ForgotPassword);

    }
    useEffect(() => {
        dispatch(profileAction());
    }, [dispatch]);

    useEffect(() => {
        if (!showGoogleForm) return;

        const handleMessage = (event) => {
            if (event.data === 'formSubmitted') {
                console.log('[Google Form] Submission detected');

                dispatch(userConfirmQuestionnaire()).then(() => {
                    dispatch(profileAction());
                });
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [showGoogleForm]);

    if (isLoading) {
        return <div className="loader-container"><div className="loader loader-main-color"></div></div>
    }

    return (
        <div className="App transaction-page transaction-details-page">

            {!isLoading && profileData && (
                <>
                <div className="title-row">
                    <h1>Profile</h1>
                </div>
                <div className="panel">
                    <div className="merchant-profile-panel">
                        {isQuestionnaireRequired && profileData && !profileData.questionnaire_submitted ?
                            <>
                                {showGoogleForm ? (
                                    <div id="google-form-container">
                                        <iframe
                                            id="google-form-frame"
                                            src={googleFormUrl}
                                            width="640" height="717" frameBorder="0" marginHeight="0" marginWidth="0">loading…
                                        </iframe>
                                    </div>

                                ) : (
                                    <button type="button" onClick={() => setShowGoogleForm(true)}
                                            className="ui-button stroke-black-button btn-m-size table-column-visibility-toggle">Pass
                                        questionnaire</button>
                                )}
                            </>
                            : ''}
                        {isVerificationPresent ?
                            <>
                                {IS_SUMSUB_ENABLED == 1 ?
                                    <>
                                        {profileData.status === 8 ?
                                            <div className="panel-verification-warning panel-verification-warning-0">
                                                <div>
                                                    <img src='/icons/icon-warning.svg' alt="icon-warning.svg"/>
                                                    <span className="panel-verification-warning-text">You need to verify the account.</span>
                                </div>
                                <Link to='' className="btn-verify" onClick={getVerificationLink}>Verify</Link>
                            </div>
                            : ''}
                            {profileData.status === 9 ?
                            <div className="panel-verification-warning panel-verification-warning-1">
                                <div>
                                <img src='/icons/icon-info.svg' alt="icon-warning.svg" />
                                <span className="panel-verification-warning-text">Your account is currently undergoing verification.</span>
                                </div>
                            </div>
                            : ''}
                            {profileData.status !== 9 && profileData.status !== 8 ?
                            <div className="panel-verification-warning panel-verification-warning-2">
                                <div>
                                <img src='/icons/icon-success.svg' alt="icon-warning.svg" />
                                <span className="panel-verification-warning-text">Your account has been successfully verified.</span>
                                </div>
                            </div>
                            : ''}
                            </> :
                        <>
                            <div className="panel-verification-warning panel-verification-warning-0">
                                This service is currently in development and will be released soon. Thank you for your patience.
                            </div>
                        </>}
                        </> : ''}
                        <form
                            autoComplete="off"
                            id="point-key-form"
                            className="js-validate needs-validation login-form"
                            noValidate=""
                        >
                            <div className="profile-form-heading">Information</div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">Name</label>
                                <input
                                    autoComplete="off"
                                    type="text"
                                    className={'form-control simple-input form-control-lg '}
                                    name="access_token_name"
                                    required=""
                                    disabled={true}
                                    value={profileData.name}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">Company name</label>
                                <input
                                    autoComplete="off"
                                    type="text"
                                    className={'form-control simple-input form-control-lg '}
                                    name="access_token_name"
                                    required=""
                                    disabled={true}
                                    value={profileData.company_name}
                                />
                            </div>
                            <div className="form-group county-select disabled-country-select">
                                <label className="form-label" htmlFor="signinSrEmail">Country</label>
                                <ReactFlagsSelect
                                    selected={profileData.country_registration}
                                    disabled={true}
                                    placeholder="Not selected"
                                />
                            </div>
                        </form>
                        <form
                            autoComplete="off"
                            id="point-key-form"
                            className="js-validate needs-validation login-form"
                            noValidate=""
                        >
                            <div className="profile-form-heading">Security</div>
                            <div className="form-group">
                                <span onClick={resetPassword} className='btn-change-password'>Change password</span>
                            </div>
                        </form>
                    </div>
                </div>
                </>
            )}
        </div>
    );
}
