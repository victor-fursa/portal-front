import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import DatePicker from 'react-datepicker';
import moment from "moment/moment.js";
import Modal from 'react-bootstrap/Modal';
import {merChantsAction} from "@actions/dashboard.js";
import "react-datepicker/dist/react-datepicker.css";
import {TableStab} from "@/*/component/stab/table-stab.jsx";
import {disputesAction, disputesDictAction, disputHistoryAction, updateDisputAction} from "@actions/disputes.js";
import {DisputConfig} from "@/*/config/disput-config.js";
import {formatAmount} from "@helper/format-amount.js";
import {Pagination} from "@/*/component/table/pagination.jsx";
import {formatCardMask} from "@helper/format-card-mask.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";


export const Disputes = () => {
    const [paginator, setCurrentPaginator] = useState({page: 1, limit: DisputConfig.DEFAULT_DISPLAY_ITEMS});
    const [showFilter, setShowFilter] = useState(false);
    const [isAdditional, setIsAdditional] = useState(false);
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const disputes = useSelector((state) => state.disputes.data);
    const disputesDict = useSelector((state) => state.disputes.dict);
    const isLoading = useSelector((state) => state.disputes.isLoading);
    const config = useSelector((state) => state.config.config);
    const merchantsData = useSelector((state) => state.merchants.data);
    const profileData = useSelector((state) => state.profile.profile);

    const [disputHistory, setDisputHistory] = useState({});
    const [disput, setDisput] = useState({});
    const [isDisputLoading, setIsDisputLoading] = useState(false);
    const [showDisputDetailsModal, setShowDisputDetailsModal] = useState(false);
    const handleCloseDisputDetails = () => setShowDisputDetailsModal(false);

    const [showDeclineDisputModal, setShowDeclineDisputModal] = useState(false);
    const handleCloseDeclineDisputModal = () => setShowDeclineDisputModal(false);
    const [showAcceptDisputModal, setShowAcceptDisputModal] = useState(false);
    const handleCloseAcceptDisputModal = () => setShowAcceptDisputModal(false);
    const openDisputAcceptModal = () => {
        setShowDisputDetailsModal(false);
        setShowAcceptDisputModal(true);
    }
    const openDisputDeclineModal = () => {
        setShowDisputDetailsModal(false);
        setShowDeclineDisputModal(true);
    }
    const disputDetails = async (item) => {
        try {
            setIsDisputLoading(true);
            setShowDisputDetailsModal(true);
            setDisput(item);
            const result = await dispatch(disputHistoryAction(item.id));
            if (result.data.status == 2) {
                setDisputHistory(result.data.data);
                setIsDisputLoading(false);
            } else {
                setDisputHistory({});
            }
        } catch (error) {
            setIsDisputLoading(false);
        }
    };

    const [input, setInput] = useState({
        transaction_id: '',
        order_id: '',
        date_create_from: '',
        date_create_to: '',
        date_deadline_from: '',
        date_deadline_to: '',
        date_complete_from: '',
        date_complete_to: '',
        date_close_from: '',
        date_close_to: '',
        pretentious_payment_status: '',
        pretentious_payment_request_type: '',

    });
    const [filter, setFilter] = useState({
        transaction_id: null,
        order_id: null,
        date_create_from: null,
        date_create_to: null,
        date_deadline_from: null,
        date_deadline_to: null,
        date_complete_from: null,
        date_complete_to: null,
        date_close_from: null,
        date_close_to: null,
        pretentious_payment_status: null,
        pretentious_payment_request_type: null,
    });

    const [dateErrors, setDateErrors] = useState({
        date_create: '',
        date_deadline: '',
        date_complete: '',
        date_close: ''
    });

    const [showModal, setShowModal] = useState(false);
    const [updateSuccess, setUpdateSuccess] = useState(false);
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    const updateDisputAccept = () => {
        handleCloseAcceptDisputModal();
        const status = disputesDict.statuses.find((status) => status.name === DisputConfig.DISPUT_ACCEPT_STATUS_NAME);
        updateDisput(disput.id, status.id)
    };
    const updateDisputDecline = () => {
        handleCloseDeclineDisputModal();
        const status = disputesDict.statuses.find((status) => status.name === DisputConfig.DISPUT_DECLINE_STATUS_NAME);
        updateDisput(disput.id, status.id)
    };
    const updateDisput = async (id, status) => {
      try {
          const result = await dispatch(updateDisputAction(id, status));
          if (result.data.status == 2) {
              setUpdateSuccess(true);
          } else {
              setUpdateSuccess(false);
          }
      } catch (error) {
          setUpdateSuccess(false);
      }
      handleShow();
    };

    const onFilterApply = (e) => {
        e.preventDefault();

        const newErrors = {
            date_create: '',
            date_deadline: '',
            date_complete: '',
            date_close: ''
        };

        let hasError = false;

        const validateRange = (from, to, key) => {
            if (from && to && moment(from).isAfter(moment(to))) {
                newErrors[key] = '"From" date cannot be after "To" date';
                hasError = true;
            }
        };

        validateRange(input.date_create_from, input.date_create_to, 'date_create');
        validateRange(input.date_deadline_from, input.date_deadline_to, 'date_deadline');
        validateRange(input.date_complete_from, input.date_complete_to, 'date_complete');
        validateRange(input.date_close_from, input.date_close_to, 'date_close');

        setDateErrors(newErrors);

        if (hasError) return;

        setFilter({
            transaction_id: input.transaction_id ? parseInt(input.transaction_id) : null,
            order_id: input.order_id ? input.order_id : null,
            date_create_from: input.date_create_from ? moment(input.date_create_from).format('YYYY-MM-DD') : null,
            date_create_to: input.date_create_to ? moment(input.date_create_to).format('YYYY-MM-DD') : null,
            date_deadline_from: input.date_deadline_from ? moment(input.date_deadline_from).format('YYYY-MM-DD') : null,
            date_deadline_to: input.date_deadline_to ? moment(input.date_deadline_to).format('YYYY-MM-DD') : null,
            date_complete_from: input.date_complete_from ? moment(input.date_complete_from).format('YYYY-MM-DD') : null,
            date_complete_to: input.date_complete_to ? moment(input.date_complete_to).format('YYYY-MM-DD') : null,
            date_close_from: input.date_close_from ? moment(input.date_close_from).format('YYYY-MM-DD') : null,
            date_close_to: input.date_close_to ? moment(input.date_close_to).format('YYYY-MM-DD') : null,
            pretentious_payment_status: input.pretentious_payment_status ? parseInt(input.pretentious_payment_status) : null,
            pretentious_payment_request_type: input.pretentious_payment_request_type ? parseInt(input.pretentious_payment_request_type) : null,
        })
    }

    const getRequestTypeName = (id) => {
        if (disputesDict.requestTypes) {
            const name = disputesDict.requestTypes.find((status) => parseInt(status.id) === id);
            return name ? name.name : '';
        }
        return '';
    }
    const getDisputStatusName = (id) => {
        if (disputesDict.statuses) {
            const name = disputesDict.statuses.find((status) => parseInt(status.id) === id);
            return name ? name.name : '';
        }
        return '';
    }

    const getPaymentStatusColor = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.colour : '#F59E0B';
    };
    const getPaymentStatusBackgroundColor = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.background : '#ffffff';
    };

    const onChange = (e) => {
        setInput({...input, [e.target.name]: e.target.name === 'payment_status_id' ? parseInt(e.target.value) : e.target.value});
    }

    const onDateChange = (e, name) => {
        setInput({...input, [name]: e});
    }

    const clearFilters = () => {
        setInput({
            transaction_id: '',
            order_id: '',
            date_create_from: '',
            date_create_to: '',
            date_deadline_from: '',
            date_deadline_to: '',
            date_complete_from: '',
            date_complete_to: '',
            date_close_from: '',
            date_close_to: '',
            pretentious_payment_status: '',
            pretentious_payment_request_type: '',
        });
        setFilter({
            transaction_id: null,
            order_id: null,
            date_create_from: null,
            date_create_to: null,
            date_deadline_from: null,
            date_deadline_to: null,
            date_complete_from: null,
            date_complete_to: null,
            date_close_from: null,
            date_close_to: null,
            pretentious_payment_status: null,
            pretentious_payment_request_type: null,
        });
    }



    useEffect(() => {
        if (!showModal) {
            dispatch(disputesDictAction());
            dispatch(disputesAction(filter, paginator, isAdditional ? disputes.list : null));
            setIsAdditional(false);
        }
        if (!merchantsData.merchantPoints) {
            dispatch(merChantsAction());
        }
    }, [dispatch, paginator, showModal, filter]);

    return (
        <div className="App transaction-page disputes-page">
            <div className="title-row">
                <h1>Disputes</h1>
                <div>

                </div>
            </div>
            <div className="filter-section">
                <form
                    autoComplete="off"
                    id="set-password-form"
                    className="js-validate needs-validation login-form filter-form"
                    noValidate=""
                    onSubmit={onFilterApply}
                >
                <div className="panel">
                    <div className="panel-body">
                        <div className="flex items-center justify-end w-full gap-4">
                            <Button onClick={() => setShowFilter(!showFilter)}
                                    size={ButtonSizeEnum.M} type={ButtonTypeEnum.Accent}>
                                    {showFilter ? (
                                                <>
                                                    <Icon name="close" size={20} className='primary-icon-stroke'/>
                                                    Cancel
                                                </>) :
                                        (<>
                                            <Icon name="filter" size={20}
                                                  className='primary-icon-stroke'/>
                                            {t('transactions_filters_title')}
                                        </>)}
                            </Button>
                            <Button onClick={clearFilters}
                                    size={ButtonSizeEnum.L}
                                    type={ButtonTypeEnum.Transparent}>
                                <Icon name="reset" size={20}
                                      className='primary-icon-stroke'/>
                                Reset filter
                            </Button>
                            <Button buttonType="submit" className="apply-button"
                                    size={ButtonSizeEnum.M}
                                    type={ButtonTypeEnum.Primary}>
                                {t('transactions_filters_apply_button')}
                            </Button>
                        </div>
                    </div>
                    {showFilter && (
                        <div className="disput-filters">
                            <div className="date-form-group">
                                <div className="panel-title">
                                    Date of request
                                </div>
                                <div className="date-form-group-container">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_from')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_create ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_create_from} onChange={(e) => onDateChange(e, 'date_create_from')} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_to')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_create ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_create_to} onChange={(e) => onDateChange(e, 'date_create_to')} />
                                </div>
                                </div>
                            </div>
                            <div className="date-form-group">
                                <div className="panel-title">
                                    Deadline
                                </div>
                                <div className="date-form-group-container">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_from')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_deadline ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_deadline_from} onChange={(e) => onDateChange(e, 'date_deadline_from')} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_to')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_deadline ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_deadline_to} onChange={(e) => onDateChange(e, 'date_deadline_to')} />
                                </div>
                                </div>
                            </div>
                            <div className="date-form-group">
                                <div className="panel-title">
                                    Completion date
                                </div>
                                <div className="date-form-group-container">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_from')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_complete ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_complete_from} onChange={(e) => onDateChange(e, 'date_complete_from')} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_to')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_complete ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_complete_to} onChange={(e) => onDateChange(e, 'date_complete_to')} />
                                </div>
                                </div>
                            </div>
                            <div className="date-form-group">
                                <div className="panel-title">
                                    Closing date
                                </div>
                                <div className="date-form-group-container">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_from')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_close ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_close_from} onChange={(e) => onDateChange(e, 'date_close_from')} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_date_to')}</label>
                                    <DatePicker
                                        placeholderText="----"
                                        className={'form-control simple-input form-control-lg '+ (dateErrors.date_close ? 'error-control' : '')}
                                        dateFormat="YYYY-MM-dd"
                                        calendarStartDay={1}
                                        selected={input.date_close_to} onChange={(e) => onDateChange(e, 'date_close_to')} />
                                </div>
                                </div>
                            </div>
                            <div className="lower-filters-disput">
                                <div className="panel-title">{t('transactions_filters_filter_by')}</div>
                                <div className="panel-body">
                                    <div className="form-group">
                                        <label className="form-label">Status</label>
                                        <select className="form-select form-control form-control-lg" aria-label="Default select example" name="pretentious_payment_status"
                                                value={input.pretentious_payment_status}
                                                onChange={onChange}>
                                            <option key="0" value=""></option>
                                            { disputesDict.statuses.map((item) => (
                                                <option key={item.id} value={item.id}>{item.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signinSrEmail">Type</label>
                                        <select className="form-select form-control form-control-lg" aria-label="Default select example" name="pretentious_payment_request_type"
                                                value={input.pretentious_payment_request_type}
                                                onChange={onChange}>

                                            <option key="0" value=""></option>
                                            { disputesDict.requestTypes.map((item) => (
                                                <option key={item.id} value={item.id}>{item.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_transaction_id')}</label>
                                        <input
                                            autoComplete="off"
                                            type="text"
                                            className={'form-control simple-input form-control-lg '}
                                            name="transaction_id"
                                            value={input.transaction_id}
                                            onChange={onChange}
                                            required=""
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="signinSrEmail">{t('transactions_filters_order_id')}</label>
                                        <input
                                            autoComplete="off"
                                            type="text"
                                            className={'form-control simple-input form-control-lg '}
                                            name="order_id"
                                            value={input.order_id}
                                            onChange={onChange}
                                            required=""
                                        />
                                    </div>
                            </div>
                            </div>
                        </div>
                    )}
                </div>
                </form>
            </div>
            <div className="position-relative">
            <div className="table-container">
            {disputes.list &&
            <table className="table display-lg">
                <thead className='thead-center'>
                <tr>
                    <th>{t('trans_details_transaction_id')}</th>
                    <th>{t('transactions_filters_order_id')}</th>
                    <th>Mask Card</th>
                    <th>{t('trans_details_amount')}</th>
                    <th>{t('trans_details_currency')}</th>
                    <th>{t('transaction_process')}</th>
                    <th>Type</th>
                    <th>Date of request</th>
                    <th>Deadline</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {disputes.list && disputes.list.length ? disputes.list.map((item) => (
                    <tr key={item.id} onClick={() => disputDetails(item)}>
                        <td>{item.payment_id}</td>
                        <td>{item.order_id}</td>
                        <td>{formatCardMask(item.card_short)}</td>
                        <td className="text-right">{formatAmount(item.amount)}</td>
                        <td className="text-center">{item.currency}</td>
                        <td className="tr-date-process"><div className="date-process-inner">{item.date_process}</div></td>
                        <td className="text-center">{getRequestTypeName(item.request_type_id)}</td>
                        <td className="tr-date-process"><div className="date-process-inner">{item.date_create}</div></td>
                        <td className="tr-date-process"><div className="date-process-inner">{item.date_deadline}</div></td>
                        <td className="text-center"><span className="payment-status" style={{backgroundColor: getPaymentStatusBackgroundColor(config.transaction_payment_statuses, item.request_status_id), color: getPaymentStatusColor(config.transaction_payment_statuses, item.request_status_id)}}>{getDisputStatusName(item.request_status_id)}</span></td>
                    </tr>
                )) : null}
                </tbody>
            </table>
            }
            {!profileData.merchant_ids?.length ? (
                <TableStab/>
            ) : ''}
            {profileData.merchant_ids?.length ? (
                <Pagination
                    setCurrentPaginator={setCurrentPaginator}
                    totalCount={disputes.total_count}
                    paginator={paginator}
                    setIsAdditional={setIsAdditional}
                    maxPagesToShowInitial={DisputConfig.PAGES_TO_SHOW}
                />
            ) : '' }
            </div>
            {isLoading &&  <Loader isOverlay={true} size={56}/>}
            </div>

            <Modal className="refund-modal" show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>{updateSuccess
                    && <><img src="/icons/refund-success.svg"/><div className="refund-message">Updated successful</div></>}
                    {!updateSuccess  && <><img src="/icons/refund-fail.svg"/><div className="refund-message">Something went wrong</div></>}
                    </Modal.Body>
                <Modal.Footer>
                    {/*{!refundSuccess ? <>*/}
                    {/*<Link to={RoutesEnum.Support + '?m=Refund ' + currentRefundId}><div className="btn-support" >Support</div></Link>*/}
                    {/*<div className="btn-ok" onClick={handleClose} >Ok</div>*/}
                    {/*    </>*/}
                    {/*: ''}*/}
                </Modal.Footer>
            </Modal>

            <Modal className="refund-modal" show={showDeclineDisputModal} onHide={handleCloseDeclineDisputModal}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to dispute this?
                </Modal.Body>
                <Modal.Footer>
                    {/*<div className="button-filter" onClick={handleCloseDeclineDisputModal} >Cancel</div>*/}
                    {/*<div className="btn-ok" onClick={updateDisputDecline} >Yes</div>*/}
                    <Button  onClick={handleCloseDeclineDisputModal}
                             size={ButtonSizeEnum.M}
                             type={ButtonTypeEnum.Accent}>
                        Cancel
                    </Button>
                    <Button onClick={updateDisputDecline}
                            className="apply-button"
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Primary}>
                        Yes
                    </Button>
                </Modal.Footer>
            </Modal>
            <Modal className="refund-modal" show={showAcceptDisputModal} onHide={handleCloseAcceptDisputModal}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to accept this?
                </Modal.Body>
                <Modal.Footer>
                    <Button  onClick={handleCloseAcceptDisputModal}
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Accent}>
                        Cancel
                    </Button>
                    <Button onClick={updateDisputAccept}
                            className="apply-button"
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Primary}>
                        Yes
                    </Button>
                    {/*<div className="button-filter" onClick={handleCloseAcceptDisputModal} >Cancel</div>*/}
                    {/*<div className="btn-ok" onClick={updateDisputAccept} >Yes</div>*/}
                </Modal.Footer>
            </Modal>

            <Modal className="transaction-details-modal disput-details-modal" show={showDisputDetailsModal} onHide={handleCloseDisputDetails}>
                {isDisputLoading ?
                    <div className="loader-container loader-container-overlay"><div className="loader loader-main-color"></div></div>
                    : <>
                        <Modal.Header closeButton>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="transaction-details">
                            <div className="transaction-details-row">
                                <div>Transaction ID</div>
                                <div>{disput.payment_id}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Order ID</div>
                                <div>{disput.order_id}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Mask Card</div>
                                <div>{disput.card_short}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Amount</div>
                                <div>{disput.amount} {disput.currency}</div>
                            </div>
                            {disput.fee_amount && disput.fee_currency ?
                                <div className="transaction-details-row">
                                    <div>Fee</div>
                                    <div>{disput.fee_amount} {disput.fee_currency}</div>
                                </div>
                            : ''}
                            <div className="transaction-details-row">
                                <div>Date Process</div>
                                <div>{disput.date_process}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Type</div>
                                <div>{getRequestTypeName(disput.request_type_id)}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Date of request</div>
                                <div>{disput.date_create}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Deadline</div>
                                <div>{disput.date_deadline}</div>
                            </div>
                            {disputHistory.list ? disputHistory.list.map((item) => (
                                <>
                                <div className="transaction-details-row">
                                    <div>Date change</div>
                                    <div>{item.date_change}</div>
                                </div>
                                <div className="transaction-details-row">
                                    <div>Status</div>
                                    <div>{getDisputStatusName(item.request_status_id)}</div>
                                </div>
                                </>
                            )) : null}
                        </div>
                        </Modal.Body>
                        <Modal.Footer>
                            {/*<div className="button-filter" onClick={openDisputDeclineModal} >Dispute</div>*/}
                            {/*<div className="btn-ok" onClick={openDisputAcceptModal} >Accept</div>*/}
                            <Button onClick={openDisputDeclineModal}
                                     size={ButtonSizeEnum.M}
                                     type={ButtonTypeEnum.Accent}>
                                Dispute
                            </Button>
                            <Button onClick={openDisputAcceptModal}
                                    className="apply-button"
                                    size={ButtonSizeEnum.M}
                                    type={ButtonTypeEnum.Primary}>
                                Accept
                            </Button>
                        </Modal.Footer>
                    </>
                }
            </Modal>
        </div>
    )
}
