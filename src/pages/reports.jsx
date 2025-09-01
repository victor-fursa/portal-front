import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import "react-datetime/css/react-datetime.css";
import {Pagination} from "@/*/component/table/pagination.jsx";
import {createReport, reportsAction} from "@actions/reports.js";
import moment from "moment/moment.js";
import {reportDownloadAction, reportRefreshAction} from "@actions/report-download.js";
import Modal from "react-bootstrap/Modal";
import DatePicker from "react-datepicker";
import {ReportsTemplateSelect} from "@/*/component/select/reports-template-select.jsx";
import {reportTemplateCreate, reportTemplateDelete, reportTemplateList} from "@actions/report-template.js";
import {
    reportScheduledCreate,
    reportScheduledDelete,
    reportScheduledUpdate,
    reportsScheduledAction
} from "@actions/report-scheduled.js";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Loader from "@/*/component/ui/loader/Loader.jsx";


export const Reports = () => {
    const [paginator, setCurrentPaginator] = useState({page: 1, limit: 9});
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const [isAdditional, setIsAdditional] = useState(false);
    const reports = useSelector((state) => state.reports.data);
    const reportsScheduled = useSelector((state) => state.reportsScheduled.data);
    const isLoading = useSelector((state) => state.reports.isLoading);
    const isLoadingScheduled = useSelector((state) => state.reportsScheduled.isLoading);
    const [activeDownloadingReport, setActiveDownloadingReport] = useState(false);

    const config = useSelector((state) => state.config.config);

    const [tab, setTab] = useState(1);
    const handleTabChange = (tabId) => {
        setCurrentPaginator({page: 1, limit: 9})
        setTab(tabId);
    }

    const [showCreateReportResultModal, setShowCreateReportResultModal] = useState(false);
    const [createReportResultSuccess, setCreateReportResultSuccess] = useState(false);

    const handleCloseReportResultModal = () => {
        setShowCreateReportResultModal(false);
    }


    const [showReportCreateModal, setShowReportCreateModal] = useState(false);
    const [templateMode, setTemplateMode] = useState(false);
    const [inputs, setInputs] = useState({date_start:'', date_end:'', next_run:'', name:'', file_type: '', report_period: ''});
    const [errors, setErrors] = useState({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
    const [availableFields, setAvailableFields] = useState(config.transaction_fields);
    const [selectedFields, setSelectedFields] = useState([]);
    const [selectedReport, setSelectedReport] = useState('one-time');
    const [reportTemplates, setReportTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState([]);
    const [editingReportId, setEditingReportId] = useState(null);
    const [reportType, setReportType] = useState(null);


    const getReportTemplateList = async () => {
        const result = await dispatch(reportTemplateList());
        if (result.data.status === 2) {
            setReportTemplates(result.data.data.list);
        }
    };

    const hideReportModal = () => {
        setTemplateMode(false);
        setShowReportCreateModal(false);
    }
    const addToSelectedFields = (selectedItem) => {
        const itemExists = selectedFields.find(item => item.id === selectedItem.id);
        if (!itemExists) {
            setSelectedFields([...selectedFields, selectedItem]);
        }
        setAvailableFields(availableFields.filter(item => item.id !== selectedItem.id));
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
    }
    const addToAvailableFields = (selectedItem) => {
        const itemExists = availableFields.find(item => item.id === selectedItem.id);
        if (!itemExists) {
            setAvailableFields([...availableFields, selectedItem]);
        }
        setSelectedFields(selectedFields.filter(item => item.id !== selectedItem.id));
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
    }
    const moveAllToAvailableFields = () => {
        setAvailableFields(config.transaction_fields);
        setSelectedFields([]);
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
    }
    const moveAllToSelectedFields = () => {
        setAvailableFields([]);
        setSelectedFields(config.transaction_fields);
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
    }
    const handleTemplateOptionClick = (item, action) => {
        if (action === 'delete') {
            processDeleteReportTemplate(item.id);
            return;
        }
        if (item.type === 2) {
            setReportType(2);
            setSelectedTemplate(item);
            setInputs({...inputs, name: item.name});
            return;
        }
        if (item.type === 3) {
            setReportType(3);
            setSelectedTemplate(item);
            setInputs({...inputs, name: item.name});
            return;
        }
        setReportType(1);
        if (item.id == 0) {
            setTemplateMode(true);
            moveAllToAvailableFields();
        } else {
            setSelectedTemplate(item);
            setInputs({...inputs, name: item.name})
            setSelectedFields(config.transaction_fields.filter(obj => JSON.parse(item.params).transaction_fields.includes(obj.name)))
        }

    };

    const processDeleteReportTemplate = async (id) => {
        await dispatch(reportTemplateDelete(id));
        getReportTemplateList();
    };
    const deleteReportScheduled = async (id) => {
        await dispatch(reportScheduledDelete(id));
        setCurrentPaginator({page: 1, limit: 9});
    };
    const editReportScheduled = (item) => {
        setReportType(1);
        setEditingReportId(item.id);
        setTemplateMode(true);
        setInputs({date_start:'', date_end:'', next_run: moment.unix(item.next_run).toDate(), name: item.name, file_type: item.file_type, report_period: item.report_period});
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
        setSelectedReport('regular');
        const selectedFieldsItem = config.transaction_fields.filter(obj => JSON.parse(item.params).transaction_fields.includes(obj.name));
        setSelectedFields(selectedFieldsItem);
        setShowReportCreateModal(true);
        let availableFieldsItem = config.transaction_fields;
        selectedFieldsItem.forEach((selectedItem) => {
            availableFieldsItem = availableFieldsItem.filter(item => item.id !== selectedItem.id);
        });
        setAvailableFields(availableFieldsItem);
    };

    const openShowReportCreateModal = () => {
        setEditingReportId(null);
        setTemplateMode(false);
        setSelectedTemplate(null);
        setSelectedFields([]);
        setInputs({date_start:'', date_end:'', next_run:'', name:'', file_type: '', report_period: ''});
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
        setSelectedReport('one-time');
        setShowReportCreateModal(true);
    }

    const handleTimePeriodOptionClick = (item) => {
        if (item) {
            setInputs({...inputs, report_period: item})
        }
    };
    const onChange = (e) => {
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
        setInputs({...inputs, [e.target.name]: e.target.value});
    }
    const onDateChange = (e, name) => {
        setErrors({date_start: false, date_end: false, name: false, selected_fields: false, next_run: false, file_type: false, report_period: false });
        setInputs({...inputs, [name]: e});
    }
    const processCreateReport = async () => {
        const hasErrors = validateForm();
        if (hasErrors) {
            return;
        }
        setShowReportCreateModal(false);
        const fieldsIds = selectedFields.map(item => parseInt(item.id));
        if (templateMode && selectedReport === 'one-time') {
            await dispatch(reportTemplateCreate({
                transaction_fields: fieldsIds,
                name: inputs.name
            }));
        }
        if (selectedReport === 'one-time') {
            const result = await dispatch(createReport({
                report_type: reportType,
                transaction_fields: reportType === 1 ? fieldsIds : null,
                date_from: inputs.date_start ? moment(inputs.date_start).format('YYYY-MM-DD HH:mm:ss') : null,
                date_to: inputs.date_end ? moment(inputs.date_end).format('YYYY-MM-DD HH:mm:ss') : null,
                file_type: parseInt(inputs.file_type),
                report_period: inputs.report_period && inputs.report_period.id ? inputs.report_period.id : null,
            }));
            if (result.data.status === 2) {
                setCreateReportResultSuccess(true);
                getReportTemplateList();
                setCurrentPaginator({page: 1, limit: 9});
                dispatch(reportsAction({page: 1, limit: 9}));
            }
        }
        if (selectedReport === 'regular') {
            let data = {
                transaction_fields: fieldsIds,
                name: inputs.name,
                next_run: inputs.next_run ? moment(inputs.next_run).format('YYYY-MM-DD HH:mm:ss') : null,
                file_type: parseInt(inputs.file_type),
                report_period: inputs.report_period.id ? parseInt(inputs.report_period.id) : parseInt(inputs.report_period),
            };
            let result = null;
            if (editingReportId) {
                data = {...data, id: parseInt(editingReportId)}
                result = await dispatch(reportScheduledUpdate(data));
            } else {
                result = await dispatch(reportScheduledCreate(data));
            }
            if (result.data.status === 2) {
                setCreateReportResultSuccess(true);
                getReportTemplateList();
                setCurrentPaginator({page: 1, limit: 9});
                dispatch(reportsScheduledAction({page: 1, limit: 9}));
            }
        }
        setShowCreateReportResultModal(true);
    };

    const validateForm = () => {
        let hasErrors = false;

        let newErrors = {
            date_start: false,
            date_end: false,
            name: false,
            selected_fields: false,
            next_run: false,
            file_type: false,
            report_period: false
        };

        // Validate report name
        if (!inputs.name || inputs.name.trim() === "") {
            newErrors.name = "Report name is required.";
            hasErrors = true;
        }


        if (selectedReport === 'one-time' && (!inputs.report_period || inputs.report_period.id === 0)) {
            // Validate date_start
            if (!inputs.date_start) {
                newErrors.date_start = "Start date is required.";
                hasErrors = true;
            }

            // Validate date_end
            if (!inputs.date_end) {
                newErrors.date_end = "End date is required.";
                hasErrors = true;
            } else if (inputs.date_start && inputs.date_end < inputs.date_start) {
                newErrors.date_end = "End date cannot be earlier than start date.";
                hasErrors = true;
            }
        }

        // Validate file_type
        if (!inputs.file_type) {
            newErrors.file_type = "File type is required.";
            hasErrors = true;
        }

        // Validate report period
        if (!inputs.report_period && (newErrors.date_start || selectedReport === 'regular')) {
            newErrors.report_period = "Report period is required.";
            hasErrors = true;
        }

        if (selectedFields.length === 0 && reportType === 1) {
            newErrors.selected_fields = "At least one field must be selected.";
            hasErrors = true;
        }

        if (selectedReport === "regular" && !inputs.next_run) {
            newErrors.next_run = "Next run date is required for regular reports.";
            hasErrors = true;
        }

        setErrors(newErrors);
        return hasErrors;
    };

    const getReportName = (reportType) => {
        if (reportType == 1) {
            return 'Transaction list'
        }
        if (reportType == 2) {
            return 'Conversion report'
        }
        if (reportType == 3) {
            return 'Conversion report by payment method'
        }
    }

    const getStatusName = (item) => {
        if (!config.report_statuses) {
            return 'Unknown Status';
        }
        const foundStatus = config.report_statuses.find((status) => status.id === item.status);
        return foundStatus ? foundStatus.name : 'Unknown Status';
    }

    const getStatusColor = (item) => {
        if (!config.report_statuses) {
            return 'Unknown Status';
        }
        const foundStatus = config.report_statuses.find((status) => status.id === item.status);
        return foundStatus ? foundStatus.colour : '#F59E0B';
    };

    const getStatusBackgroundColor = (item) => {
        if (!config.report_statuses) {
            return 'Unknown Status';
        }
        const foundStatus = config.report_statuses.find((status) => status.id === item.status);
        return foundStatus ? foundStatus.background : '#ffffff';
    };

    const downloadReport = async (id) => {
        setActiveDownloadingReport(id);
        const result = await dispatch(reportDownloadAction(id));
        if (result.data.status == 2) {
            setActiveDownloadingReport(null);
            window.open(result.data.data.link, '_blank');
        } else {
            setActiveDownloadingReport(null);
            alert('something went wrong')
        }

    }
    const refreshReport = async (id) => {
        await dispatch(reportRefreshAction(id));
        dispatch(reportsAction(paginator, isAdditional ? reports.list : null));
    }

    useEffect(() => {
        if (tab === 1) {
            dispatch(reportsAction(paginator, isAdditional ? reports.list : null));
        }
        if (tab === 2) {
            dispatch(reportsScheduledAction(paginator, isAdditional ? reports.list : null));
        }
        setIsAdditional(false);
    }, [dispatch, paginator]);

    useEffect(() => {
        getReportTemplateList();
    }, []);

    return (
        <div className="App transaction-page">
            <div className="title-row">
                <h1>Reports</h1>
            </div>
            <div className="md:relative flex md:flex-row flex-col-reverse">
                <div className="dashboard-tabs">
                    <div onClick={() => handleTabChange(1)}
                         className={'dasboard-tabs-item ' + (1 === tab ? 'active' : '')}>Reports list
                    </div>
                    <div onClick={() => handleTabChange(2)}
                         className={'dasboard-tabs-item ' + (2 === tab ? 'active' : '')}>Regular reports
                    </div>
                </div>
                <Button size={ButtonSizeEnum.M}
                        onClick={() => openShowReportCreateModal()}
                        className="md:absolute right-0 w-fit"
                        type={ButtonTypeEnum.Primary}>
                    Create report
                </Button>
            </div>
            {(isLoading || isLoadingScheduled) && <div className="loader-container">
                <div className="loader loader-main-color"></div>
            </div>}
            {!isLoading && !isLoadingScheduled && tab === 1 &&
                <table className="table display-lg">
                    <thead>
                    <tr>
                        <th>Report name</th>
                        <th>Period</th>
                        <th className="wide-column">Creation date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {!isLoading && reports.list && reports.list.length ? reports.list.map((item) => (
                        <tr key={item.id}>
                            <td>{getReportName(item.type)}</td>
                            <td>{moment(item.period_from).format('YYYY-MM-DD') + ' - ' + moment(item.period_to).format('YYYY-MM-DD')}</td>
                            <td>{moment.unix(item.created_at).format('YYYY-MM-DD HH:mm:ss')}</td>
                            <td><span className="payment-status"
                                style={{
                                    backgroundColor: getStatusBackgroundColor(item),
                                    color: getStatusColor(item)
                                }}
                            >{getStatusName(item)}</span></td>
                            <td className="action-button-container">{
                                (item.status == 3 || item.status == 4) && item.id !== activeDownloadingReport ?
                                <div onClick={() => downloadReport(item.id)}
                                     className="action-button">Download</div> : ''
                            }
                            {
                                item.id === activeDownloadingReport ?
                                    <Loader isOverlay={false} size={18}/> : ''
                            }
                            {item.status == 5 ?
                                <div onClick={() => refreshReport(item.id)}
                                     className="action-button">Refresh</div> : ''
                            }</td>
                        </tr>
                    )) : ''}
                    </tbody>
                </table>
            }
            {!isLoading && !isLoadingScheduled && tab === 2 &&
                <table className="table display-lg">
                    <thead>
                    <tr>
                        <th>Report name</th>
                        <th>Date of last report generation</th>
                        <th className="wide-column">Date of next report generation</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {!isLoading && reportsScheduled.list && reportsScheduled.list.length ? reportsScheduled.list.map((item) => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.previous_run ? moment.unix(item.previous_run).format('YYYY-MM-DD HH:mm:ss') : ''}</td>
                            <td>{moment.unix(item.next_run).format('YYYY-MM-DD HH:mm:ss')}</td>
                            <td className="d-flex min-w-fit">
                                <div onClick={() => editReportScheduled(item)}
                                     className="action-button-inline"><img src='/icons/edit-pencil.svg'/></div>
                                <div onClick={() => deleteReportScheduled(item.id)}
                                     className="action-button-inline"><img src='/icons/delete.svg'/></div>
                            </td>
                        </tr>
                    )) : ''}
                    </tbody>
                </table>
            }
            {!isLoading && !isLoadingScheduled && tab === 1 &&
                <Pagination
                    setCurrentPaginator={setCurrentPaginator}
                    totalCount={reports.total_count}
                    paginator={paginator}
                    setIsAdditional={setIsAdditional}
                    maxPagesToShowInitial={9}
                />
            }
            {!isLoading && !isLoadingScheduled && tab === 2 &&
                <Pagination
                    setCurrentPaginator={setCurrentPaginator}
                    totalCount={reportsScheduled.total_count}
                    paginator={paginator}
                    setIsAdditional={setIsAdditional}
                    maxPagesToShowInitial={9}
                />
            }
            <Modal className="refund-modal save-filter-modal create-report-modal" show={showReportCreateModal}
                   onHide={hideReportModal}>
                <Modal.Header closeButton>
                    Create report
                </Modal.Header>
                <Modal.Body>
                    <form className="login-form create-report-form">
                        {!templateMode ?
                        <div className="form-row form-row-labeled">
                            <label className="form-label"
                                   htmlFor="signinSrEmail">Report type</label>
                            <ReportsTemplateSelect
                                selectedOption={selectedTemplate}
                                defaultName={'Custom report'}
                                reportsTemplates={reportTemplates}
                                handleTemplateOptionClick={handleTemplateOptionClick}
                                showDelete={true}
                            />
                            {errors.selected_fields && <span className="invalid-feedback d-block">Please select Type</span>}
                        </div>
                        : ''}
                        {templateMode ?
                            <div className="form-row form-row-labeled">
                                <label className="form-label"
                                       htmlFor="signinSrEmail">Name</label>
                                <input
                                    autoComplete="off"
                                    type="text"
                                    className={'form-control simple-input form-control-lg '}
                                    name="name"
                                    placeholder="Enter report name"
                                    value={inputs.name}
                                    onChange={onChange}
                                    required=""
                                />
                                {errors.name && <span className="invalid-feedback d-block">{errors.name}</span>}
                            </div>
                        : ''}
                        {templateMode ?
                            <div className="form-row fields-widget">
                                <div className='transaction-fields-container'>
                                    <label className='form-label'>Available parameters</label>
                                    <div className='fields-list'>
                                        {availableFields.map((option, index) => (
                                            <div  key={index} className="field-list-item"
                                                  onClick={() => addToSelectedFields(option)}>
                                                {t(option.name)} <span>+</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className='controls-container'>
                                    <div className="button-filter"
                                         onClick={() => moveAllToSelectedFields()}>Add all
                                    </div>
                                    <div className="button-filter"
                                         onClick={() => moveAllToAvailableFields()}>Delete all
                                    </div>
                                </div>
                                <div className='transaction-fields-container'>
                                    <label className='form-label'>Added parameters</label>
                                    <div className='fields-list'>
                                        {selectedFields.map((option, index) => (
                                            <div  key={index} className="field-list-item"
                                                  onClick={() => addToAvailableFields(option)}>
                                                {t(option.name)} <span>-</span>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.selected_fields && <span
                                        className="invalid-feedback d-block">{errors.selected_fields}</span>}
                                </div>
                            </div>
                        : ''}
                        {templateMode && selectedReport === 'one-time' ?
                            <div className="form-row form-row-labeled">
                                <label className="form-label"
                            htmlFor="signinSrEmail">Time range</label>
                            <ReportsTemplateSelect
                                selectedOption={inputs.report_period}
                                defaultName='Custom time range'
                                reportsTemplates={[{id: 1, name: 'Previous Day'},{id: 2, name: 'Previous Week'},{id: 3, name: 'Previous Month'},{id: 4, name: 'Previous Year'}]}
                                handleTemplateOptionClick={handleTimePeriodOptionClick}
                            />
                                {errors.report_period && <span className="invalid-feedback d-block">{errors.report_period}</span>}
                            </div>
                            : ''}
                        {!templateMode || (inputs.report_period && inputs.report_period.id === 0 && selectedReport === 'one-time')  ?
                            <div className="form-row">
                                <div className="form-group date-start-container">
                                    <label className="form-label" htmlFor="signinSrEmail">Date from</label>
                                    <DatePicker
                                        showTimeSelect
                                        placeholderText="----"
                                        className="form-control simple-input form-control-lg"
                                        timeFormat="HH:mm"
                                        dateFormat="YYYY-MM-dd HH:mm"
                                        calendarStartDay={1}
                                        maxDate={moment().toDate()}
                                        selected={inputs.date_start}
                                        onChange={(e) => onDateChange(e, 'date_start')}/>
                                    {errors.date_start && <span className="invalid-feedback d-block">{errors.date_start}</span>}
                                </div>
                                <div className="form-group date-start-container">
                                    <label className="form-label"
                                           htmlFor="signinSrEmail">Date to</label>
                                    <DatePicker
                                        showTimeSelect
                                        placeholderText="----"
                                        className="form-control simple-input form-control-lg"
                                        timeFormat="HH:mm"
                                        dateFormat="YYYY-MM-dd HH:mm"
                                        calendarStartDay={1}
                                        selected={inputs.date_end}
                                        maxDate={moment().add(1, 'days').toDate()}
                                        onChange={(e) => onDateChange(e, 'date_end')}/>
                                    {errors.date_end && <span
                                        className="invalid-feedback d-block">{errors.date_end}</span>}
                                </div>
                            </div>
                            : ''}
                        {templateMode && !editingReportId ?
                            <div className="form-row form-row-labeled">
                                <div className="report-toggle">
                                    <button
                                        type='button'
                                        className={selectedReport === 'one-time' ? 'active' : ''}
                                        onClick={() => setSelectedReport('one-time')}
                                    >
                                        One-time report
                                    </button>
                                    <button
                                        type='button'
                                        className={selectedReport === 'regular' ? 'active' : ''}
                                        onClick={() => setSelectedReport('regular')}
                                    >
                                        Regular report
                                    </button>
                                </div>
                            </div>
                        : ''}
                        {templateMode && selectedReport == 'regular' ?
                            <div className="form-row form-row-labeled">
                                <label className="form-label"
                                       htmlFor="signinSrEmail">The time of receiving the report</label>
                                <DatePicker
                                    showTimeSelect
                                    placeholderText="----"
                                    className="form-control simple-input form-control-lg"
                                    timeFormat="HH:mm"
                                    dateFormat="YYYY-MM-dd HH:mm"
                                    calendarStartDay={1}
                                    selected={inputs.next_run}
                                    onChange={(e) => onDateChange(e, 'next_run')}/>
                                {errors.next_run && <span className="invalid-feedback d-block">{errors.next_run}</span>}
                            </div>
                            : ''}
                        {templateMode && selectedReport == 'regular' ?
                            <div className="form-row form-row-labeled">
                                <label className="form-label">Periodicity of receiving the report</label>
                                <div className="dropdown-select">
                                    <select className="form-select form-control form-control-lg"
                                            name="report_period"
                                            value={inputs.report_period}
                                            onChange={onChange}>
                                        <option value="" disabled selected>Select</option>
                                        <option value='1'>Every Day</option>
                                        <option value='2'>Every Week</option>
                                        <option value='3'>Every Month</option>
                                        <option value='4'>Every Year</option>
                                    </select>
                                </div>
                                {errors.report_period && <span className="invalid-feedback d-block">{errors.report_period}</span>}
                            </div>
                            : ''}
                            <div className="form-row form-row-labeled">
                                <label className="form-label">Format</label>
                                <div className="dropdown-select">
                                    <select className="form-select form-control form-control-lg"
                                            name="file_type"
                                            value={inputs.file_type}
                                            onChange={onChange}>
                                        <option value="" disabled>Select</option>
                                        <option value='1'>xslx</option>
                                        <option value='2'>csv</option>
                                    </select>
                                </div>
                                {errors.file_type && <span
                                    className="invalid-feedback d-block">{errors.file_type}</span>}
                            </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={hideReportModal}
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Accent}>
                        Cancel
                    </Button>
                    <Button onClick={processCreateReport}
                            className="apply-button"
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Primary}>
                        {editingReportId ? 'Update' : 'Create'}
                    </Button>
                </Modal.Footer>
            </Modal>
            <Modal className="refund-modal" show={showCreateReportResultModal} onHide={handleCloseReportResultModal}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>{createReportResultSuccess
                    && <><img src="/icons/refund-success.svg"/><div className="refund-message">Report successfully {editingReportId ? 'updated' : 'created'}</div></>}
                    {!createReportResultSuccess  && <><img src="/icons/refund-fail.svg"/><div className="refund-message">Something went wrong, please try again later</div></>}
                </Modal.Body>
            </Modal>
        </div>
    )
}
