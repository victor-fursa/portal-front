import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "react-datepicker/dist/react-datepicker.css";
import { TableStab } from "@/*/component/stab/table-stab.jsx";
import { fetchBankOptions, fetchCountriesOptions, fetchCurrenciesOptions } from "@slices/appPayoutOptionsSlice.js";
import moment from "moment/moment.js";
import PayoutsTable from "@pages/payout/payout-transactions/components/payouts-table.jsx";
import PayoutsTableFilter from "@pages/payout/payout-transactions/components/payouts-table-filter.jsx";

const INITIAL_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

export const PayoutTransactions = () => {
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
        payment_type_id: query?.payment_type_id || null,
        transaction_id: query?.transaction_id || null,
        merchant_point_id: query?.merchant_point_id || [],
        date_from: query?.date_from ? moment(queryObject.date_from).format(INITIAL_DATE_FORMAT) : today,
        date_to: query?.date_to ? moment(queryObject.date_to).format(INITIAL_DATE_FORMAT) : tomorrow,
        amount: query?.amount || null,
        currency: query?.currency || [],
        country_code: query?.country_code || [],
        bank_name: query?.bank_name || [],
    });

    const clearedFilters = {
        payment_status_id: null,
        payment_type_id: null,
        transaction_id: null,
        merchant_point_id: [],
        date_from: today,
        date_to: tomorrow,
        amount: null,
        currency: [],
        country_code: [],
        bank_name: [],
    }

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
                <PayoutsTableFilter initialFilterState={filters}
                             clearedFilter={clearedFilters}
                             onFilterApply={handleFilterApply}/>
                <div className="table-container">
                    <PayoutsTable filters={filters}
                    />

                    {!profileData.merchant_ids?.length && <TableStab/>}
                </div>
            </div>
    )
}
