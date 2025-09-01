import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {useDispatch} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import {pointKeyDetailsAction} from "@actions/point-key-details.js";
import moment from "moment/moment.js";
import Modal from "react-bootstrap/Modal";
import {pointKeyUpdateAction} from "@actions/point-key-update.js";
import {pointKeyCreateAction} from "@actions/point-key-create.js";
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

export const PointKeyDetailsUpdate = () => {
    const { id, keyId } = useParams();
    const isUpdate = !!keyId;
    const [key, setKey] = useState({});
    const [inputs, setInputs] = useState({date_start:'', date_end:'', status_code:'', public_key: ''});
    const [errors, setErrors] = useState({date_start: false, date_end: false, status_code: false, public_key: false });
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    const { t, i18n } = useTranslation();
    const pointKeyDetails = async (id, keyId) => {
        try {
            setLoading(true)
            const result = await dispatch(pointKeyDetailsAction(id, keyId));
            if (result.data.status == 2) {
                setLoading(false);
                setKey(result.data.data);
                setInputs({...inputs, status_code: result.data.data.status_code, date_start: result.data.data.date_start, date_end: result.data.data.date_end, public_key: result.data.data.public_key});
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    };

    const onKeySubmit = (e) => {
        e.preventDefault();
        if (!inputs.public_key || !inputs.date_start || !inputs.date_end) {
            setErrors({...errors, public_key: !inputs.public_key, date_end: !inputs.date_end, date_start: !inputs.date_start})
            return;
        }
        if (inputs.date_end < inputs.date_start) {
            setErrors({...errors, date_end: t('public_key_date_end_error')})

            return;
        }

        if (isUpdate) {
            updateKey({
                id: parseInt(keyId),
                merchant_point_id: parseInt(id),
                status_code: parseInt(inputs.status_code),
                date_start: moment(inputs.date_start).format('YYYY-MM-DD HH:mm:ss'),
                date_end: moment(inputs.date_end).format('YYYY-MM-DD HH:mm:ss'),
                public_key: inputs.public_key
            })
        } else {
            createKey({
                merchant_point_id: parseInt(id),
                date_start: moment(inputs.date_start).format('YYYY-MM-DD HH:mm:ss'),
                date_end: moment(inputs.date_end).format('YYYY-MM-DD HH:mm:ss'),
                public_key: inputs.public_key
            })
        }
    }

    const updateKey = async (payload) => {
        try {
            const result = await dispatch(pointKeyUpdateAction(payload));
            if (result.data.status == 2) {
                navigate('/point/' + id + '/key/' + keyId)
            }
        } catch (error) {
        }
        handleShow();
    };
    const createKey = async (payload) => {
        try {
            const result = await dispatch(pointKeyCreateAction(payload));
            if (result.data.status == 2) {
                navigate('/point/' + id + '/keys')
            }
        } catch (error) {
        }
        handleShow();
    };

    const onChange = (e) => {
        setErrors({date_start: false, date_end: false, status_code: false, public_key: false });
        setInputs({...inputs, [e.target.name]: e.target.name === 'status_code' ? parseInt(e.target.value) : e.target.value});
    }

    const onDateChange = (e, name) => {
        setErrors({date_start: false, date_end: false, status_code: false, public_key: false });
        setInputs({...inputs, [name]: e});
    }


    useEffect(() => {
        if (isUpdate) {
            pointKeyDetails(id, keyId);
        }
    }, [dispatch]);

    return (
        <div className="App transaction-page update-key-page transaction-details-page">
            <div className="title-row">
                <h1>{isUpdate ? t('key_details_update_button') : t('public_key_add_title')}</h1>
            </div>
            <div className="panel">
                <div className="panel-body">
                    <form
                        autoComplete="off"
                        id="point-key-form"
                        className="js-validate needs-validation login-form"
                        noValidate=""
                        onSubmit={onKeySubmit}
                    >
                        <div className="form-row">
                            <div className="form-group date-start-container">
                                <label className="form-label" htmlFor="signinSrEmail">{t('public_key_date_start')}</label>
                                <DatePicker
                                    placeholderText="----"
                                    className={"form-control simple-input form-control-lg "}
                                    dateFormat="YYYY-MM-dd"
                                    selected={inputs.date_start}
                                    onChange={(e) => onDateChange(e, 'date_start')} />
                                {errors.date_start && <span className="invalid-feedback d-block">{t('field_empty_error')}</span>}
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">{t('public_key_date_start')}</label>
                                <DatePicker
                                    placeholderText="----"
                                    className={"form-control simple-input form-control-lg "}
                                    dateFormat="YYYY-MM-dd"
                                    selected={inputs.date_end}
                                    onChange={(e) => onDateChange(e, 'date_end')} />
                                {errors.date_end && <span className="invalid-feedback d-block">{typeof errors.date_end === 'string' ? errors.date_end : t('field_empty_error')}</span>}
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">{t('point_access_token_status')}</label>
                                <select className="form-select form-control form-control-lg"
                                        aria-label="Default select example"
                                        name="status_code"
                                        disabled={!isUpdate}
                                        value={inputs.status_code}
                                        onChange={onChange}
                                >
                                    <option value="0">{t('point_status_disabled')}</option>
                                    <option value="1">{t('point_status_enabled')}</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="signinSrEmail">{t('public_key_public_key')}</label>
                                <textarea
                                    rows="10"
                                    autoComplete="off"
                                    className={'form-control simple-input form-control-lg ' + (errors.public_key ? 'error-control' : '')}
                                    name="public_key"
                                    required=""
                                    value={inputs.public_key}
                                    onChange={onChange}
                                />
                                {errors.public_key && <span className="invalid-feedback d-block">{t('field_empty_error')}</span>}
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <div className="d-grid gap-2">
                                    <button id="submit" type="submit" className="btn btn-filter btn-lg">{isUpdate ? t('public_key_update_button') : t('public_key_add_button')}</button>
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
                    <img src="/icons/refund-fail.svg"/><div className="refund-message"></div>
                </Modal.Body>
                <Modal.Footer>
                </Modal.Footer>
            </Modal>
        </div>
    );
}
