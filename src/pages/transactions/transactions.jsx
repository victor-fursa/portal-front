import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "react-datepicker/dist/react-datepicker.css";
import { TableStab } from "@/*/component/stab/table-stab.jsx";
import TransactionsTable from "@pages/transactions/components/transactions-table.jsx";
import TableFilter from "@pages/transactions/components/table-filter.jsx";
import { fetchBankOptions, fetchCountriesOptions, fetchCurrenciesOptions } from "@slices/appOptionsSlice.js";
import moment from "moment/moment.js";


const INITIAL_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

export const Transactions = () => {
    const today = useMemo(() => moment().startOf('day').format(INITIAL_DATE_FORMAT), []);
    const tomorrow = useMemo(() => moment().add(1, 'days').startOf('day').format(INITIAL_DATE_FORMAT), []);

    const {t} = useTranslation();
    const dispatch = useDispatch();
    const profileData = useSelector((state) => state.profile.profile);
    const location = useLocation();

    const parseQueryString = () => {
        const params = new URLSearchParams(location.search);
        const merchantPointId = params.get('merchant_point_id');
        const currencies = params.get('currency');
        const banks = params.get('bank_name');
        const countries = params.get('country_code');

        return {
            ...Object.fromEntries(params.entries()),
            merchant_point_id: merchantPointId ? merchantPointId.split(',').map(id => Number(id)) : [],
            currency: currencies ? currencies.split(',').map(id => id) : [],
            bank_name: banks ? banks.split(',').map(id => id) : [],
            country_code: countries ? countries.split(',').map(id => id) : [],
        };
    };

    const queryObject = useMemo(parseQueryString, []);

    const initialFilterState = (query) => ({
        payment_status_id: query?.payment_status_id || null,
        transaction_id: query?.transaction_id || null,
        merchant_point_id: query?.merchant_point_id || [],
        uuid: query?.uuid || null,
        order_id: query?.order_id || null,
        date_from: query?.date_from ? moment(queryObject.date_from).format(INITIAL_DATE_FORMAT) : today,
        date_to: query?.date_to ? moment(queryObject.date_to).format(INITIAL_DATE_FORMAT) : tomorrow,
        amount: query?.amount || null,
        currency: query?.currency || [],
        arn: query?.arn || null,
        country_code: query?.country_code || [],
        bin: query?.bin || null,
        method: query?.method || null,
        bank_name: query?.bank_name || [],
    });

    const clearedFilter = {
        payment_status_id: null,
        transaction_id: null,
        merchant_point_id: [],
        uuid: null,
        order_id: null,
        date_from: today,
        date_to: tomorrow,
        amount: null,
        currency: [],
        arn: null,
        country_code: [],
        bin: null,
        method: null,
        bank_name: [],
    };

    const [filters, setFilters] = useState(initialFilterState(queryObject));

    const handleFilterApply = (filter) => {
        setFilters(filter);
    };

    useEffect(() => {
        dispatch(fetchBankOptions());
        dispatch(fetchCountriesOptions());
        dispatch(fetchCurrenciesOptions());
    }, [])


    return (
            <div className="App transaction-page">
                <div className="title-row">
                    <h1>{t('transactions_title')}</h1>
                </div>
                <TableFilter initialFilterState={filters}
                             clearedFilter={clearedFilter}
                             onFilterApply={handleFilterApply}/>
                <div className="table-container">
                    <TransactionsTable filters={filters}
                    />

                    {!profileData.merchant_ids?.length && <TableStab/>}
                </div>
            </div>
    )
}
