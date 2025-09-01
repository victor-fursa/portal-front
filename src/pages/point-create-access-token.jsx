import {useTranslation} from "react-i18next";
import {useParams} from "react-router-dom";
import {useState} from "react";
import {useDispatch} from "react-redux";
import Modal from 'react-bootstrap/Modal';
import moment from 'moment'
import DatePicker from 'react-datepicker';
import {pointCreateAccessTokenAction} from "@actions/point-create-access-token.js";
import "react-datepicker/dist/react-datepicker.css";


export const PointCreateAccessToken = () => {
    const { id } = useParams();
    const [inputs, setInput] = useState({access_token_name: "", access_token_status: 1, access_token_expire_date:""});
    const [errors, setErrors] = useState({access_token_name: false, access_token_expire_date: false});
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const [showModal, setShowModal] = useState(false);
    const [token, setToken] = useState('');
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    const onChange = (e) => {
        setErrors({access_token_name: false, access_token_expire_date: false});
        setInput({...inputs, [e.target.name]: e.target.name === 'access_token_status' ? parseInt(e.target.value) : e.target.value});
    }

    const onDateExpireChange = (e) => {
        setErrors({access_token_name: false, access_token_expire_date: false});
        setInput({...inputs, access_token_expire_date: e});
    }

    const onAccessTokenCreate = (e) => {
        e.preventDefault();
        if (!inputs.access_token_name || !inputs.access_token_expire_date) {
            setErrors({...errors, access_token_expire_date: !inputs.access_token_expire_date, access_token_name: !inputs.access_token_name})
            return;
        }

        createToken({...inputs, merchant_point_id: parseInt(id), access_token_expire_date: moment(inputs.access_token_expire_date).format('YYYY-MM-DD HH:mm:ss')})
    }

    const createToken = async (payload) => {
        try {
            const result = await dispatch(pointCreateAccessTokenAction(payload));
            if (result.data.status == 2) {
                setToken(result.data.data.token);
            } else {
                setToken('');
            }
        } catch (error) {
            setToken('')
        }
        handleShow();
    };

    if (isLoading) {
        return <div>Loading ... </div>
    }

    return (
        <div className="App transaction-page transaction-details-page">
            <div className="title-row">
                <h1>{t('points_create_access_token')}</h1>
            </div>
            <div className="panel">
                <div className="panel-body">
                    <form
                        autoComplete="off"
                        id="create-access-token-form"
                        className="js-validate needs-validation login-form"
                        noValidate=""
                        onSubmit={onAccessTokenCreate}
                    >
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">{t('point_access_token_name')}</label>
                            <input
                                autoComplete="off"
                                type="text"
                                className={'form-control simple-input form-control-lg ' + (errors.access_token_name ? 'error-control' : '')}
                                name="access_token_name"
                                required=""
                                onChange={onChange}
                            />
                            {errors.access_token_name && <span className="invalid-feedback d-block position-absolute">{t('field_empty_error')}</span>}
                        </div>
                        <div className="form-group">
                            <label className="form-label">{t('point_access_token_status')}</label>
                            <select className="form-select form-control form-control-lg"
                                    aria-label="Default select example"
                                    name="access_token_status"
                                    onChange={onChange}
                            >
                                <option value="0">{t('create_access_token_status_0')}</option>
                                <option value="1">{t('create_access_token_status_1')}</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">{t('point_access_token_expire_date')}</label>
                            <DatePicker
                                placeholderText="----"
                                className={"form-control simple-input form-control-lg "}
                                dateFormat="YYYY-MM-dd"
                                selected={inputs.access_token_expire_date}
                                onChange={onDateExpireChange} />
                            {errors.access_token_expire_date && <span className="invalid-feedback d-block position-absolute">{t('field_empty_error')}</span>}
                        </div>
                        <div className="form-group ">
                            <div className="d-grid gap-2">
                                <button id="submit" type="submit" className="btn btn-filter btn-lg">{t('point_access_token_button')}</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <Modal className="refund-modal" show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>{token.length ?
                    <><img src="/icons/refund-success.svg"/><div className="refund-message">{ token }</div></> :
                    <><img src="/icons/refund-fail.svg"/><div className="refund-message"></div></>}
                </Modal.Body>
                <Modal.Footer>
                </Modal.Footer>
            </Modal>
        </div>
    );
}
