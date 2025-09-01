import {useTranslation} from "react-i18next";
import {useState} from "react";
import {useDispatch} from "react-redux";
import Modal from "react-bootstrap/Modal";
import {supportSendAction} from "@actions/send-support.js";
import "react-datetime/css/react-datetime.css";

export const Support = () => {
    const queryString = window.location.search;
    const params = new URLSearchParams(queryString);

    const dispatch = useDispatch();
    const [inputs, setInputs] = useState({title: params.get('m') ?? '', message:''});
    const [errors, setErrors] = useState({title: false, message: false });
    const { t, i18n } = useTranslation();
    const [showModal, setShowModal] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    const onSupportSubmit = (e) => {
        e.preventDefault();
        if (!inputs.title || !inputs.message) {
            if (!inputs.title) {
                setErrors({...errors, title: true})
            }
            if (!inputs.message) {
                setErrors({...errors, message: true})
            }
            return;
        }

        sendSupport(inputs);
    }

    const sendSupport = async (payload) => {
        try {
            const result = await dispatch(supportSendAction(payload));
            if (result.data.status == 2) {
                setIsSuccess(true);
                setInputs({title:'', message:''})
            } else {
                setIsSuccess(false);
            }
        } catch (error) {
            setIsSuccess(false);
        }

        handleShow();
    };

    const onChange = (e) => {
        setErrors({title: false, message: false });
        setInputs({...inputs, [e.target.name]:  e.target.value});
    }


    return (
        <div className="App transaction-page update-key-page transaction-details-page">
            <div className="title-row">
                <h1>{t('support_title')}</h1>
            </div>
            <div className="panel">
                <div className="panel-body">
                    <form
                        autoComplete="off"
                        id="point-key-form"
                        className="js-validate needs-validation login-form"
                        noValidate=""
                        onSubmit={onSupportSubmit}
                    >
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">{t('support_title_text')}</label>
                                <input
                                    autoComplete="off"
                                    className={'form-control simple-input form-control-lg ' + (errors.title ? 'error-control' : '')}
                                    name="title"
                                    placeholder={t('support_title_hint')}
                                    required=""
                                    value={inputs.title}
                                    onChange={onChange}
                                />
                            </div>
                        </div><div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">{t('support_message_text')}</label>
                                <textarea
                                    rows="5"
                                    autoComplete="off"
                                    className={'form-control simple-input form-control-lg ' + (errors.message ? 'error-control' : '')}
                                    name="message"
                                    placeholder={t('support_message_hint')}
                                    required=""
                                    value={inputs.message}
                                    onChange={onChange}
                                />
                                {errors.message && <span className="invalid-feedback d-block">{t('field_empty_error')}</span>}
                            </div>
                    </div>
                        <div className="form-row">
                            <div className="form-group">
                                <div className="d-grid gap-2">
                                    <button id="submit" type="submit" className="btn btn-filter btn-lg">{t('support_send_button')}</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <Modal className="refund-modal" show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    {isSuccess
                        && <><img src="/icons/refund-success.svg"/><div className="refund-message">{t('support_message_send_ok')}</div></>}
                    {!isSuccess  && <><img src="/icons/refund-fail.svg"/><div className="refund-message"></div></>}
                </Modal.Body>
                <Modal.Footer>
                </Modal.Footer>
            </Modal>
        </div>
    );
}
