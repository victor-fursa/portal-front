import {useTranslation} from "react-i18next";
import {Link, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {pointsAction} from "@actions/points.js";
import "react-datetime/css/react-datetime.css";
import {TableStab} from "@/*/component/stab/table-stab.jsx";
import {Pagination} from "@/*/component/table/pagination.jsx";
import Modal from "react-bootstrap/Modal";
import {pointDetailsAction} from "@actions/point-details.js";
import {pointCreatePaymentUrlAction} from "@actions/point-create-payment-url.js";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";

export const Points = () => {
    const [paginator, setCurrentPaginator] = useState({page: 1, limit: 9});
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isAdditional, setIsAdditional] = useState(false);
    const points = useSelector((state) => state.points.data);
    const isLoading = useSelector((state) => state.points.isLoading);
    const config = useSelector((state) => state.config.config);
    const profileData = useSelector((state) => state.profile.profile);

    const [isVisibleCreatePaymentModal, setIsVisibleCreatePaymentModal] = useState(false);
    const [isVisibleCreatePaymentResultModal, setIsVisibleCreatePaymentResultModal] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);
    const [availableCurrencies, setAvailableCurrencies] = useState([]);
    const [availableMethods, setAvailableMethods] = useState([]);
    const [createPaymentInput, setCreatePaymentInput] = useState({amount: '', currency: '', description: '', merchantPointId: null, method: '', firstName: '', lastName: '', email: ''})
    const [createPaymentErrors, setCreatePaymentErrors] = useState({amount: false, firstName: false, lastName: false, email: false})
    const [paymentCreateResult, setPaymentCreateResult] = useState({data: '', success: false})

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

    const pointDetails = (id) => {
        navigate('/point/' + id);
    }
    const pointCreateAccessTokenDetails = (e, id) => {
        e.stopPropagation();
        navigate('/point/' + id + '/access-token');
    }

    const openCreatePaymentModal = async (e, id) => {
        e.stopPropagation();
        setModalLoading(true);
        setIsVisibleCreatePaymentModal(true);
        const result = await dispatch(pointDetailsAction(id));
        if (result.data.status == 2) {
            setModalLoading(false);
            let currencies = result.data.data.bank_account_collection.map(item => item.currency);
            currencies = [...new Set(currencies)];
            if (!currencies.length) {
                setIsVisibleCreatePaymentModal(false);
                setPaymentCreateResult({data: 'Oops We messed up, sorry for the inconvenience.', success: false})
                setIsVisibleCreatePaymentResultModal(true);
            }
            const availableMethods = result.data.data.bank_account_collection.reduce((acc, item) => {
                if (!acc[item.currency]) {
                    acc[item.currency] = [{ label: 'Default', value: 'default' }];
                }
                if (item.acquiring_type_id && item.acquiring_type_id.includes(7)) {
                    const hasOpenBanking = acc[item.currency].some(method => method.value === 'external_form');
                    if (!hasOpenBanking) {
                        acc[item.currency].unshift({ label: 'Open banking', value: 'external_form' });
                    }
                }

                return acc;
            }, {});
            setAvailableMethods(availableMethods);
            setAvailableCurrencies(currencies);
            setCreatePaymentInput({amount: '', description: '', currency: currencies[0], merchantPointId: parseInt(id), method: 'default'})
        } else {
            setModalLoading(false);
        }
    }
    const  handleCloseCreatePaymentModal = () => {
        setIsVisibleCreatePaymentModal(false);
    }
    const  handleCloseCreatePaymentResultModal = () => {
        setIsVisibleCreatePaymentResultModal(false);
    }
    const onCreatePaymentInputChange = (e) => {
        if (e.target.name === 'amount') {
            const regex = /^\d*\.?\d{0,2}$/;
            const inputValue = e.target.value;
            if (inputValue === '' || regex.test(inputValue)) {
                setCreatePaymentInput({...createPaymentInput, [e.target.name]: e.target.value});
            }
        } else {
            setCreatePaymentInput({...createPaymentInput, [e.target.name]: e.target.value});
        }
        setCreatePaymentErrors({amount: false, firstName: false, lastName: false, email: false});
    }

    const processCreatePaymentUrl = async () => {
        if (
            !createPaymentInput.amount
            || createPaymentInput.method === 'external_form'
            && (
                !createPaymentInput.firstName
                || !createPaymentInput.lastName
                || !createPaymentInput.email
                || !validateEmail(createPaymentInput.email)
            )
        ) {
            let errors = {amount: false, firstName: false, lastName: false, email: false}
            if (!createPaymentInput.amount) {
                errors.amount = true;
            }
            if (createPaymentInput.method === 'external_form' ) {
                if (!createPaymentInput.email || !validateEmail(createPaymentInput.email)) {
                    errors.email = true;
                }
                if (!createPaymentInput.firstName) {
                    errors.firstName = true;
                }
                if (!createPaymentInput.lastName) {
                    errors.lastName = true;
                }
            }

            setCreatePaymentErrors(errors);
            return;
        }
        setModalLoading(true);
        try {
            const data = {
                ...createPaymentInput,
                amount: parseFloat(createPaymentInput.amount),
                description: createPaymentInput.description ? createPaymentInput.description : null,
                method: availableMethods[createPaymentInput.currency]
                    && availableMethods[createPaymentInput.currency].length > 1 ? createPaymentInput.method : 'default',
                firstName: createPaymentInput.firstName,
                lastName: createPaymentInput.lastName,
                email: createPaymentInput.email,
            }
            const result = await dispatch(pointCreatePaymentUrlAction(data));
            setModalLoading(false);
            setIsVisibleCreatePaymentModal(false);
            if (!result.data.data) {
                setPaymentCreateResult({data: 'Oops We messed up, sorry for the inconvenience.', success: false})
            } else {
                setPaymentCreateResult(result.data.data)
            }

            setIsVisibleCreatePaymentResultModal(true);
        } catch (error) {
            setModalLoading(false);
        }
    }

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            )
    }

    const [copySuccess, setCopySuccess] = useState('');

    const handleCopyClick = (value) => {
        // Use the Clipboard API to copy the input value to the clipboard
        navigator.clipboard.writeText(value).then(() => {
            setCopySuccess('Copied!');
        }).catch(err => {
            setCopySuccess('Failed to copy!');
        });
    };


    useEffect(() => {
        dispatch(pointsAction(paginator, isAdditional ? points.list : null));
        setIsAdditional(false);
    }, [dispatch, paginator]);

    return (
        <div className="App transaction-page">
            <div className="title-row">
                <h1>{t('points_title')}</h1>
            </div>
            {isLoading && <div className="loader-container"><div className="loader loader-main-color"></div></div>}
            {!isLoading &&
            <table className="table display-lg table-active-rows">
                <thead>
                <tr>
                    <th>#</th>
                    <th>{t('point_details_name')}</th>
                    <th>{t('point_details_status')}</th>
                    <th>{t('points_create_access_token')}</th>
                    <th>Create payment</th>
                </tr>
                </thead>
                <tbody>
                {!isLoading && points.list && points.list.length && points.list.map((item) => (
                    <tr key={item.id} onClick={() => pointDetails(item.id)}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, item.status), color: getStatusColor(config.colours, item.status)}}>{item.status}</span></td>
                        <td className="action-button-container"><div onClick={(e) => pointCreateAccessTokenDetails(e, item.id)} className="action-button"><img src='/icons/key.svg'/></div></td>
                        <td className="action-button-container"><div onClick={(e) => openCreatePaymentModal(e, item.id)} className="action-button create-payment-btn">Create payment</div></td>
                    </tr>
                ))}
                </tbody>
            </table>
            }
            {!profileData.merchant_ids?.length ? (
                <TableStab/>
            ) : ''}
            <div className="display-sm">
                {!isLoading && points.list && points.list.length && points.list.map((item) => (
                    <div className="panel" key={item.id}>
                        <div className="panel-body">
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">#</div>
                                <div className="panel-body-line-value">{item.id}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('point_details_name')}</div>
                                <div className="panel-body-line-value">{item.name}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('point_details_status')}</div>
                                <div className="panel-body-line-value"><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, item.status), color: getStatusColor(config.colours, item.status)}}>{item.status}</span></div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('points_create_access_token')}</div>
                                <div className="panel-body-line-value"><Link to={'/point/' + item.id + '/access-token'}><div className="action-button"><img src='/icons/key.svg'/></div></Link></div>
                            </div>
                            <Link to={'/point/' + item.id}><div className="action-button">{t('transaction_details_button')}</div></Link>
                        </div>
                    </div>
                ))}
            </div>
            {!isLoading && profileData.merchant_ids?.length ?
                <Pagination
                    setCurrentPaginator={setCurrentPaginator}
                    totalCount={points.total_count}
                    paginator={paginator}
                    setIsAdditional={setIsAdditional}
                    maxPagesToShowInitial={9}
                />
            : ''}
            <Modal className="refund-modal save-filter-modal" show={isVisibleCreatePaymentModal} onHide={handleCloseCreatePaymentModal}>
                {modalLoading ?
                    <div className="loader-container loader-container-overlay"><div className="loader loader-main-color"></div></div>
                    : <>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    <form className="login-form">
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">Amount</label>
                            <input
                                autoComplete="off"
                                type="text"
                                className={'form-control simple-input form-control-lg ' + (createPaymentErrors.amount ? 'error-control' : '')}
                                name="amount"
                                value={createPaymentInput.amount}
                                onChange={onCreatePaymentInputChange}
                                required=""
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">Currency</label>
                            <select name="currency" className="form-select form-control form-control-lg" value={createPaymentInput.currency} onChange={onCreatePaymentInputChange}>
                                {availableCurrencies.map((currency, index) => (
                                    <option key={index} value={currency}>
                                        {currency}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {availableMethods[createPaymentInput.currency] && availableMethods[createPaymentInput.currency].length >1 ?
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">Method</label>
                            <select name="method" className="form-select form-control form-control-lg" value={createPaymentInput.method} onChange={onCreatePaymentInputChange}>
                                {availableMethods[createPaymentInput.currency].map((item, index) => (
                                    <option key={index} value={item.value}>
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        : ''}
                        {createPaymentInput.method === 'external_form' ?
                            <>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">First Name</label>
                                    <input
                                        autoComplete="off"
                                        type="text"
                                        className={'form-control simple-input form-control-lg ' + (createPaymentErrors.firstName ? 'error-control' : '')}
                                        name="firstName"
                                        value={createPaymentInput.firstName}
                                        onChange={onCreatePaymentInputChange}
                                        required=""
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">Last Name</label>
                                    <input
                                        autoComplete="off"
                                        type="text"
                                        className={'form-control simple-input form-control-lg ' + (createPaymentErrors.lastName ? 'error-control' : '')}
                                        name="lastName"
                                        value={createPaymentInput.lastName}
                                        onChange={onCreatePaymentInputChange}
                                        required=""
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">Email</label>
                                    <input
                                        autoComplete="off"
                                        type="text"
                                        className={'form-control simple-input form-control-lg ' + (createPaymentErrors.email ? 'error-control' : '')}
                                        name="email"
                                        value={createPaymentInput.email}
                                        onChange={onCreatePaymentInputChange}
                                        required=""
                                    />
                                </div>
                            </>
                            : ''}
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">Comment</label>
                            <div>
                            <textarea
                                value={createPaymentInput.description}
                                className="form-control simple-input form-control-lg "
                                onChange={onCreatePaymentInputChange}
                                rows="5"
                                cols="40"
                                placeholder="optional"
                                name="description"
                            />
                            </div>
                        </div>
                    </form>
                </Modal.Body>
                        <Modal.Footer>
                            {/*<div className="button-filter" onClick={handleCloseCreatePaymentModal}>Cancel</div>*/}
                            {/*<div className="btn-ok" onClick={processCreatePaymentUrl} >Create</div>*/}
                            <Button onClick={handleCloseCreatePaymentModal}
                                    size={ButtonSizeEnum.M}
                                    type={ButtonTypeEnum.Accent}>
                                Cancel
                            </Button>
                            <Button onClick={processCreatePaymentUrl}
                                    className="apply-button"
                                    size={ButtonSizeEnum.M}
                                    type={ButtonTypeEnum.Primary}>
                                Create
                            </Button>
                        </Modal.Footer>
                    </>
                }
            </Modal><Modal className="refund-modal save-filter-modal" show={isVisibleCreatePaymentResultModal} onHide={handleCloseCreatePaymentResultModal}>
                {modalLoading ?
                    <div className="loader-container loader-container-overlay"><div className="loader loader-main-color"></div></div>
                    : <>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    {paymentCreateResult.success
                        ? <div className="input-group-with-addon">
                            <input
                                type="text"
                                className="form-control simple-input"
                                value={paymentCreateResult.data}
                                disabled={true}
                            />
                            <button className="btn btn-addon" onClick={() => handleCopyClick(paymentCreateResult.data)}>
                                <img src='/icons/copy.svg'/></button>
                            <p>{copySuccess}</p>
                        </div>
                        : paymentCreateResult.data
                    }
                </Modal.Body>
                    </>
                }
        </Modal>
        </div>
    )
}
