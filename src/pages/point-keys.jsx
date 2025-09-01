import {useTranslation} from "react-i18next";
import {Link, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {pointKeysAction} from "@actions/point-keys.js";
import {pointKeyGenerateAction} from "@actions/point-key-generate.js";
import Modal from "react-bootstrap/Modal";
import "react-datetime/css/react-datetime.css";
import {Pagination} from "@/*/component/table/pagination.jsx";
import "@styles/pages/points-key-page.scss";


export const PointKeys = () => {
    const { id } = useParams();
    const [paginator, setCurrentPaginator] = useState({page: 1, limit: 9});
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isAdditional, setIsAdditional] = useState(false);
    const pointKeys = useSelector((state) => state.pointKeys.data);
    const isLoading = useSelector((state) => state.pointKeys.isLoading);
    const [showModal, setShowModal] = useState(false);
    const [key, setKey] = useState('');
    const config = useSelector((state) => state.config.config);
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    const generateKey = async () => {
        try {
            const result = await dispatch(pointKeyGenerateAction());
            if (result.data.status == 2) {
                setKey(result.data.data.public_key);
            } else {
                setKey('');
            }
        } catch (error) {
            setKey('')
        }
        handleShow();
    };

    const pointKeyDetails = (merchantsPointId, id) => {
        navigate('/point/' + merchantsPointId + '/key/' + id);
    }

    const getStatusBackgroundColor = (color, status) => {
        if (status.toLowerCase() === 'enabled') {
            return color.color_enabled_background;
        }
        return color.color_disabled_background;
    };

    const getStatusColor = (color, status) => {
        if (status.toLowerCase() === 'enabled') {
            return color.color_enabled;
        }
        return color.color_disabled;
    };


    useEffect(() => {
        dispatch(pointKeysAction(id, paginator, isAdditional ? pointKeys.list : null));
        setIsAdditional(false);
    }, [dispatch, paginator]);

    return (
        <div className="App transaction-page">
            <div className="title-row">
                <h1>{t('keys_title')}</h1>
                <div className="keys-generic-block">
                    <Link to={'/point/' + id + '/key/create'}><div className="button-heading button-filter button-action"><img src='/icons/add.svg' alt='filter'/> {t('public_key_add_title')}</div></Link>
                    <div className="button-heading button-filter button-action display-lg" onClick={generateKey}><img src='/icons/key.svg' alt='filter'/> {t('keys_generate_public_keys_button')}</div>
                </div>
            </div>
            {isLoading && <div className="loader-container"><div className="loader loader-main-color"></div></div>}
            {!isLoading &&
            <table className="table display-lg table-active-rows">
                <thead>
                <tr>
                    <th>#</th>
                    <th>{t('keys_point_id')}</th>
                    <th>{t('keys_key_type')}</th>
                    <th>{t('keys_date_start')}</th>
                    <th>{t('keys_date_end')}</th>
                    <th>{t('keys_status')}</th>
                </tr>
                </thead>
                <tbody>
                {!isLoading && pointKeys.list && pointKeys.list.length && pointKeys.list.map((item) => (
                    <tr key={item.id} onClick={() => pointKeyDetails(item.merchants_point_id, item.id)}>
                        <td>{item.id}</td>
                        <td>{item.merchants_point_id}</td>
                        <td>{item.public_key_type}</td>
                        <td>{item.date_start}</td>
                        <td>{item.date_end}</td>
                        <td><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, item.status), color: getStatusColor(config.colours, item.status)}}>{item.status}</span></td>
                    </tr>
                ))}
                </tbody>
            </table>
            }
            <div className="display-sm">
                {!isLoading && pointKeys.list && pointKeys.list.length && pointKeys.list.map((item) => (
                    <div className="panel" key={item.id}>
                        <div className="panel-body">
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">#</div>
                                <div className="panel-body-line-value">{item.id}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('keys_point_id')}</div>
                                <div className="panel-body-line-value">{item.merchants_point_id}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('keys_key_type')}</div>
                                <div className="panel-body-line-value">{item.public_key_type}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('keys_date_start')}</div>
                                <div className="panel-body-line-value">{item.date_start}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('keys_date_end')}</div>
                                <div className="panel-body-line-value">{item.date_end}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('keys_status')}</div>
                                <div className="panel-body-line-value"><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, item.status), color: getStatusColor(config.colours, item.status)}}>{item.status}</span></div>
                            </div>
                            <Link to={'/point/' + item.merchants_point_id + '/key/' + item.id}><div className="action-button">{t('transaction_details_button')}</div></Link>
                        </div>
                    </div>
                ))}
            </div>
            {!isLoading &&
                <Pagination
                    setCurrentPaginator={setCurrentPaginator}
                    totalCount={pointKeys.total_count}
                    paginator={paginator}
                    setIsAdditional={setIsAdditional}
                    maxPagesToShowInitial={9}
                />
            }

            <Modal className="refund-modal" show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>{key.length
                    ? <><img src="/icons/refund-success.svg"/><div className="refund-message">{ key }</div></>
                    : <><img src="/icons/refund-fail.svg"/><div className="refund-message"></div></>}
                </Modal.Body>
                <Modal.Footer>
                </Modal.Footer>
            </Modal>
        </div>
    )
}
