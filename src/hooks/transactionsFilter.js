import { useState, useMemo } from 'react';
import moment from 'moment';

export const useTransactionFilters = () => {
    const today = useMemo(() => moment().startOf('day'), []);
    const tomorrow = useMemo(() => moment().add(1, 'days').startOf('day'), []);
    const [input, setInput] = useState({
        payment_status_id: '',
        transaction_id: '',
        merchant_point_id: '',
        uuid: '',
        order_id: '',
        date_from: today.toDate(),
        date_to: tomorrow.toDate(),
        amount: '',
        currency: '',
        arn: '',
        country_code: '',
        bin: '',
        method: '',
        bank_name: ''
    });
    const [filter, setFilter] = useState({
        payment_status_id: null,
        transaction_id: null,
        merchant_point_id: [],
        uuid: null,
        order_id: null,
        date_from: today.format('YYYY-MM-DD HH:mm:ss'),
        date_to: tomorrow.format('YYYY-MM-DD HH:mm:ss'),
        amount: null,
        currency: null,
        arn: null,
        country_code: null,
        bin: null,
        method: null,
        bank_name: null
    });

    const updateFilter = (newFilter) => setFilter({ ...filter, ...newFilter });

    const clearFilters = () => setInput({
        payment_status_id: '',
        transaction_id: '',
        merchant_point_id: '',
        uuid: '',
        order_id: '',
        date_from: today.toDate(),
        date_to: tomorrow.toDate(),
        amount: '',
        currency: '',
        arn: '',
        country_code: '',
        bin: '',
        method: '',
        bank_name: ''
    });

    return { input, setInput, filter, updateFilter, clearFilters };
};