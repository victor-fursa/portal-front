import {useEffect, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {setPasswordAction} from "@actions/login.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import { useLocation } from 'react-router-dom';
import {invalidateSetPasswordData} from "@actions/actions.js";
import {PROJECT_HEADER} from "@/*/paths.config.js";
import isFinsteeProject from "@helper/is-finstee-project.js";
import {Header} from "@/*/component/layout/header.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";

export const SetPassword = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const secret = queryParams.get('secret');
    const email = queryParams.get('email');
    const dispatch = useDispatch();
    const { t } = useTranslation()
    const [inputs, setInput] = useState({password: "", confirm_password: ""});
    const [rules, setRules] = useState({length: false, digit:false, specChar: false, lowerCase: false, upperCase: false});
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [passwordConfirmVisible, setPasswordConfirmVisible] = useState(false);
    const [errors, setErrors] = useState({password: false, confirm_password: false, mismatch: false});
    const [isTokenExpired, setIsTokenExpired] = useState(false);
    const navigate = useNavigate();
    const isLoading = useSelector((state) => state.login.isSetPasswordLoading);
    const apiError = useSelector((state) => state.login.setPasswordErrorMessage);

    useEffect(() => {
        dispatch(invalidateSetPasswordData())
    }, []);

    useEffect(() => {
        setErrors({...errors, password: apiError});
    }, [apiError]);

    const onChange = (e) => {
        setErrors({password: false, confirm_password: false, mismatch: false});
        setIsTokenExpired(false);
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
        if (!inputs.password || !inputs.confirm_password || inputs.password !== inputs.confirm_password ) {
            setErrors({password: !inputs.password, confirm_password: !inputs.confirm_password, mismatch: inputs.password !== inputs.confirm_password});
            return;
        }

        dispatch(setPasswordAction({change_password_token: secret, password: inputs.password})).then((promise) => {
            if (promise === 'success') {
                navigate(RoutesEnum.Login);
            } else {
                setIsTokenExpired(true);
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
                            <h3 className="panel-heading">{t('password_new_title').replace('EMAIL', email)}</h3>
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
                                                className={'form-control simple-input form-control-lg ' + ((errors.password || isTokenExpired) ? 'error-control' : '')}
                                                name="password"
                                                id="signupSrPassword"
                                                placeholder={t('auth_password_hint')}
                                                aria-label="10+ characters required"
                                                required=""
                                                onChange={onChange}
                                        />
                                        <a onClick={() => {
                                            setPasswordVisible(!passwordVisible)
                                        }} className="password-visibility-toggle">
                                            <Icon name="eye"/>
                                        </a>
                                    </div>
                                    {(errors.password || isTokenExpired) &&
                                            <span className={"invalid-feedback d-block"}>{apiError ? apiError : t('code_error_1412')}</span>}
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
                                        <a onClick={() => {setPasswordConfirmVisible(!passwordConfirmVisible)}}
                                           className="password-visibility-toggle">
                                            <Icon name="eye"/>
                                        </a>
                                    </div>
                                    {(errors.mismatch) &&
                                            <span className={"invalid-feedback  d-block"}>{t('password_new_match_error')}</span>}
                                </div>
                                <div className="d-grid gap-2 ">
                                    <button disabled={isLoading || !isRulesFullfiled(rules)} id="submit" type="submit" className="btn primary-button btn-lg">
                                        {isLoading && <div className="loader"></div>}
                                        {!isLoading && <span>{t('password_new_confirm_button')}</span>}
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

