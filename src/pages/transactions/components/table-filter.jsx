import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useMemo, useState } from "react";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { Form, Formik } from "formik";
import FormField from "@/*/component/ui/form-contol/form-field.jsx";
import { useLocation } from "react-router-dom";
import { nullifyEmptyStrings } from "@helper/object-formatter.js";
import { deleteFilter, getFilters } from "@actions/saved-filter.js";
import SavedFiltersList from "@pages/transactions/components/saved-filter-list.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";
import FormSelect, { toFormSelectOptions } from "@/*/component/ui/form-contol/form-select.jsx";
import { MultipleFormSelect, toMultipleFormSelectOptions } from "@/*/component/ui/form-contol/multiple-form-select.jsx";
import DatetimeRangePicker from "@/*/component/ui/datetime-range-picker/datetime-range-picker.jsx";
import CreateFilterModal from "@pages/transactions/components/modals/create-filter-modal.jsx";
import CreateReportModal from "@pages/transactions/components/modals/create-report-modal.jsx";

const INITIAL_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const TableFilter = ({onFilterApply, initialFilterState, clearedFilter}) => {
    const dispatch = useDispatch();

    const {t} = useTranslation();
    const [showFilter, setShowFilter] = useState(false);

    const merchantsData = useSelector((state) => state.merchants.data);
    const currencies = useSelector((state) => state.appOptions.currencies);
    const countries = useSelector((state) => state.appOptions.countries);
    const banks = useSelector((state) => state.appOptions.banks);

    const config = useSelector((state) => state.config.config);

    const [filters, setFilters] = useState(Object.fromEntries(
        Object.entries(initialFilterState).map(([key, value]) => [key, value === null ? '' : value])
    ));
    const [savedFilters, setSavedFilters] = useState([]);

    const [showCreateFilterModal, setShowCreateFilterModal] = useState(false);
    const [showCreateReportModal, setShowCreateReportModal] = useState(false);

    const applySavedFilter = (id, setValues) => {
        const item = savedFilters.find(item => item.id === id)
        const savedFilter = JSON.parse(item.params);
        setValues(savedFilter);
        handleApplyFilter(savedFilter);
    };


    const handleApplyFilter = (formFields) => {
        const values = {...formFields};
        nullifyEmptyStrings(values);

        const formattedFilter = {
            ...values,
            payment_status_id: values.payment_status_id ? parseInt(values.payment_status_id) : null,
            transaction_id: values.transaction_id ? parseInt(values.transaction_id) : null,
            date_from: values.date_from ? moment(values.date_from).format(INITIAL_DATE_FORMAT) : null,
            date_to: values.date_to ? moment(values.date_to).format(INITIAL_DATE_FORMAT) : null,
        };

        setFilters(formattedFilter)
        onFilterApply(formattedFilter);
    };

    const clearFilters = (resetForm) => {
        const initialValues = clearedFilter;

        resetForm({values: initialValues});
        handleApplyFilter(initialValues);
    };

    const deleteSavedFilter = async (id, event) => {
        event.stopPropagation();
        await dispatch(deleteFilter(id));
        await fetchSavedFilters();
    };

    const fetchSavedFilters = useCallback(async () => {
        const result = await dispatch(getFilters('payments'));
        setSavedFilters(result.data.data.list || []);
    }, [dispatch]);


    const handleOpenCreateFilterModal = () => setShowCreateFilterModal(true);
    const handleOpenCreateReportModal = () => setShowCreateReportModal(true);


    useEffect(() => {
        fetchSavedFilters();
    }, []);

    return (
            <div className="filter-section">
                <Formik
                        initialValues={filters}
                        onSubmit={(values, {setFieldValue}) => handleApplyFilter(values, setFieldValue)}
                >
                    {({values, setFieldValue, setValues, resetForm}) => {
                        return (
                                <Form className="js-validate needs-validation" noValidate>
                                    <div className="panel w-100">
                                        <div className="panel-body">
                                            <div className="filter-container align-items-center flex-md-row flex-column gap-4 w-100 mb-4">
                                                    <DatetimeRangePicker label="Date Range:"
                                                                         placeholder="Please Select"
                                                                         startDateControlValue={values.date_from}
                                                                         endDateControlValue={values.date_to}
                                                                         onDateValueChange={({startDate, endDate}) => {
                                                                             setFieldValue('date_from', startDate);
                                                                             setFieldValue('date_to', endDate);

                                                                             handleApplyFilter({...values, date_from: startDate, date_to: endDate}, setFieldValue);
                                                                         }}
                                                    />

                                                <div className="d-flex justify-content-sm-end gap-4 filter-buttons-block flex-md-row flex-column w-100 mt-4">
                                                    <Button onClick={handleOpenCreateReportModal}
                                                            size={ButtonSizeEnum.M}
                                                            type={ButtonTypeEnum.Transparent}>
                                                        <Icon name="download" size={20} className='download-icon'/>
                                                        {t('trans_details_download_button')}
                                                    </Button>
                                                    <Button onClick={() => setShowFilter(!showFilter)}
                                                            size={ButtonSizeEnum.M} type={showFilter? ButtonTypeEnum.Accent: ButtonTypeEnum.Primary}
                                                            className={showFilter ? '' : 'apply-button'}>
                                                        {showFilter ? (
                                                                        <>
                                                                            <Icon name="close" size={20} className='primary-icon-stroke'/>
                                                                            Cancel
                                                                        </>) :
                                                                (<>
                                                                    <Icon name="filter" size={20}
                                                                          className='filter-icon'/>
                                                                    {t('transactions_filters_title')}
                                                                </>)}
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        {showFilter && (
                                                <>
                                                    <div className="panel-title">{t('transactions_filters_filter_by')}</div>
                                                    <div className="panel-body mb-4 row gy-4">
                                                        <FormSelect label={t('transactions_filters_status')}
                                                                    name="payment_status_id"
                                                                    className="col-lg-3 col-md-4 col-6"
                                                                    options={toFormSelectOptions(config.transaction_payment_statuses, 'code', 'name')}/>

                                                        <FormField label={t('transactions_filters_transaction_id')}
                                                                   className="col-lg-3 col-md-4 col-6"
                                                                   name="transaction_id"
                                                        />
                                                        <MultipleFormSelect selectedIds={values.merchant_point_id}
                                                                            data={merchantsData?.merchantPoints || []}
                                                                            className="col-lg-3 col-md-4 col-6"
                                                                            onChange={setFieldValue}
                                                                            fieldName="merchant_point_id"
                                                                            label={t('transactions_filters_merchant_id')}
                                                                            placeholder="Select Point"
                                                                            displayFormatter={(item) => `${item.id} ${item.name}`}/>

                                                        <FormField
                                                                label={t('transactions_filters_order_id')}
                                                                className="col-lg-3 col-md-4 col-6"
                                                                name="order_id"
                                                        />
                                                        <FormField
                                                                label={t('transactions_filters_amount')}
                                                                className="col-lg-3 col-md-4 col-6"
                                                                name="amount"
                                                        />
                                                        <MultipleFormSelect selectedIds={values.currency}
                                                                            className="col-lg-3 col-md-4 col-6"
                                                                            data={toMultipleFormSelectOptions(currencies, 'value', 'name') || []}
                                                                            onChange={setFieldValue}
                                                                            fieldName="currency"
                                                                            label={t('transactions_filters_currency')}
                                                                            placeholder="Select Currencies"
                                                                            displayFormatter={(item) => `${item.name}`}/>

                                                        <MultipleFormSelect selectedIds={values.bank_name}
                                                                            className="col-lg-3 col-md-4 col-6"
                                                                            data={toMultipleFormSelectOptions(banks, 'value', 'name') || []}
                                                                            onChange={setFieldValue}
                                                                            fieldName="bank_name"
                                                                            label={t('transactions_filters_bank_name')}
                                                                            placeholder="Select Banks"
                                                                            displayFormatter={(item) => `${item.name}`}/>

                                                        <MultipleFormSelect selectedIds={values.country_code}
                                                                            className="col-lg-3 col-md-4 col-6"
                                                                            data={toMultipleFormSelectOptions(countries, 'value', 'name') || []}
                                                                            onChange={setFieldValue}
                                                                            fieldName="country_code"
                                                                            label={t('transactions_filters_country_code')}
                                                                            placeholder="Select Countries"
                                                                            displayFormatter={(item) => `${item.name}`}/>
                                                        <FormField
                                                                className="col-lg-3 col-md-4 col-6"
                                                                label={t('transactions_filters_bin')}
                                                                isOnlyDigits={true}
                                                                maxLength={6}
                                                                name="bin"
                                                        />
                                                        {/*<FormField*/}
                                                        {/*        label={t('transactions_filters_method')}*/}
                                                        {/*        name="bin"*/}
                                                        {/*        type="method"*/}
                                                        {/*/>*/}
                                                    </div>
                                                    <div className="panel-body d-flex justify-content-between align-items-center">
                                                        <Button onClick={() => clearFilters(resetForm)}
                                                                size={ButtonSizeEnum.L}
                                                                type={ButtonTypeEnum.Transparent}>
                                                            <Icon name="reset" size={20}
                                                                  className='primary-icon-stroke'/>
                                                            Reset filter
                                                        </Button>
                                                        <div className="d-flex align-items-center gap-4">
                                                            <SavedFiltersList savedFilters={savedFilters}
                                                                              onApply={(id) => applySavedFilter(id, setValues)}
                                                                              onDelete={deleteSavedFilter}
                                                                              onSave={handleOpenCreateFilterModal}
                                                            />
                                                            <Button buttonType="submit" className="apply-button"
                                                                    size={ButtonSizeEnum.M}
                                                                    type={ButtonTypeEnum.Primary}>
                                                                {t('transactions_filters_apply_button')}
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </>
                                        )}
                                    </div>
                                </Form>
                        )
                    }}
                </Formik>

                <CreateReportModal filter={filters}
                                   showCreateReportModal={showCreateReportModal}
                                   onCloseCreateReportModal={() => setShowCreateReportModal(false)}/>

                <CreateFilterModal filters={filters}
                                   type={'payments'}
                                   onCreateSavedFilter={() => fetchSavedFilters()}
                                   showCreateFilterModal={showCreateFilterModal}
                                   onCloseCreateFilterModal={() => setShowCreateFilterModal(false)}/>
            </div>
    );
};
export default TableFilter;
