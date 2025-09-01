import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {transactionDetailsAction} from "@actions/transaction-details.js";
import {useParams} from "react-router-dom";
import {transactionDownloadAction} from "@actions/transaction-download.js";
import "react-datetime/css/react-datetime.css";


export const TransactionDetails = () => {
    const { id } = useParams();
    const [transaction, setTransaction] = useState({});
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const config = useSelector((state) => state.config.config);
    const transactionDetails = async (id) => {
        try {
            setLoading(true)
            const result = await dispatch(transactionDetailsAction(id));
            if (result.data.status == 2) {
                setLoading(false);
                setTransaction(result.data.data);
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    };

    const getPaymentStatusName = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.name : 'Unknown Status';
    };

    useEffect(() => {
        transactionDetails(id);
    }, [dispatch]);

    const downloadTransaction = async (id) => {
        try {
            const response = await dispatch(transactionDownloadAction(id));
            const blob = await response.blob();
            if (blob.type === 'application/json') {
                return;
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', "transaction-" + id + ".csv" );
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            alert(error)
        }
    };
    if (isLoading) {
        return  <div className="loader-container"><div className="loader loader-main-color"></div></div>

    }

    return (
        <div className="App transaction-page transaction-details-page">
            <div className="title-row">
                <h1>{t('transaction_title')} {transaction.id}</h1>
                <div className="display-lg">
                    <div className="button-heading button-filter" onClick={() => downloadTransaction(transaction.id)}><img src='/icons/download.svg' alt='filter'/> {t('trans_details_download_button')}</div>
                </div>
            </div>
            <div className="panel">
                <div className="transaction-details">
                    <div className="transaction-details-row">
                        <div>{t('trans_details_transaction_id')}</div>
                        <div>{transaction.id}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_merchant_point_id')}</div>
                        <div>{transaction.merchants_point_id}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_card_short')}</div>
                        <div>{transaction.card_short}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_amount')}</div>
                        <div>{transaction.amount}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_currency')}</div>
                        <div>{transaction.currency}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_order_id')}</div>
                        <div>{transaction.order_id}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_uuid')}</div>
                        <div>{transaction.uuid}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_date_create')}</div>
                        <div>{transaction.date_create}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_date_confirm')}</div>
                        <div>{transaction.date_confirm}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_method')}</div>
                        <div>{transaction.method}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_status')}</div>
                        <div>{getPaymentStatusName(config.transaction_payment_statuses, transaction.payments_status_id)}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_payment_status_id')}</div>
                        <div>{transaction.payments_status_id}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_error_code')}</div>
                        <div>{transaction.error_code}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_ext_error_code')}</div>
                        <div>{transaction.ext_error_code}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_return_url')}</div>
                        <div>{transaction.return_url}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_approval_code')}</div>
                        <div>{transaction.approval_code}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_rrn')}</div>
                        <div>{transaction.rrn}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_payment_method')}</div>
                        <div>{transaction.acquiring_type_name}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_client_ip')}</div>
                        <div>{transaction.client_ip}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_country')}</div>
                        <div>{transaction.country_code}</div>
                    </div>
                    <div className="transaction-details-row">
                        <div>{t('trans_details_issuing_bank')}</div>
                        <div>{transaction.bank_name}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
