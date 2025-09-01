import Modal from "react-bootstrap/Modal";
import { formatCardMask } from "@helper/format-card-mask.js";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { transactionDetailsAction } from "@actions/transaction-details.js";
import { transactionDownloadAction } from "@actions/transaction-download.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import Button, { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";
import StatusChip from "@/*/component/ui/status-chip.jsx";

const TransactionDetailsModal = ({showTransactionDetailsModal, handleCloseTransactionDetails, transactionId}) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const [transaction, setTransaction] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (transactionId && showTransactionDetailsModal) {
            fetchTransactionDetails(transactionId);
        }
    }, [transactionId, showTransactionDetailsModal]);

    const fetchTransactionDetails = async (id) => {
        setLoading(true);
        try {
            const result = await dispatch(transactionDetailsAction(id));
            setTransaction(result.data.status === 2 ? result.data.data : {});
        } catch (error) {
            console.error("Error fetching transaction details:", error);
            setTransaction({});
        } finally {
            setLoading(false);
        }
    };

    const downloadTransaction = async () => {
        try {
            const response = await dispatch(transactionDownloadAction(transactionId));
            const blob = await response.blob();
            if (blob.type === 'application/json') {
                return;
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', "transaction-" + transactionId + ".csv");
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            alert(error)
        }
    };
    return (<Modal className="transaction-details-modal"
                   show={showTransactionDetailsModal}
                   onHide={handleCloseTransactionDetails}>

        <Modal.Header>
            <Button onClick={() => downloadTransaction()}
                    disabled={loading}
                    type={ButtonTypeEnum.Secondary}>
                <Icon name="download" size={20} className='download-icon'/>
                {t('trans_details_download_button')}
            </Button>
        </Modal.Header>
        <Modal.Body>
            <div className="ui-modal-content">
                {loading && <Loader isOverlay={true} size={40} message="Loading Transaction Details"/>}

                {!loading && transaction &&
                        <div className="transaction-details">
                            <div className="transaction-details-row">
                                <div>PSP ID</div>
                                <div>{transaction.id}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Order ID</div>
                                <div>{transaction.order_id}</div>
                            </div>
                            {/*{transaction.arn ?*/}
                            {/*<div className="transaction-details-row">*/}
                            {/*    <div>ARN</div>*/}
                            {/*    <div>{transaction.arn}</div>*/}
                            {/*</div>*/}
                            {/*: ''}*/}
                            <div className="transaction-details-row">
                                <div>{t('trans_details_status')}</div>
                                <div><StatusChip status={transaction.payments_display_status_id}/></div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Date Create</div>
                                <div>{transaction.date_create}</div>
                            </div>
                            <div className="transaction-details-row margin-after">
                                <div>Date Process</div>
                                <div>{transaction.date_process}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Mask Card</div>
                                <div>{formatCardMask(transaction.card_short)}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Amount</div>
                                <div>{transaction.amount} {transaction.currency}</div>
                            </div>
                            {transaction.fee_amount && transaction.fee_currency ?
                            <div className="transaction-details-row">
                                <div>Fee</div>
                                <div>{transaction.fee_amount} {transaction.fee_currency}</div>
                            </div>
                            : ''}
                            <div className="transaction-details-row">
                                <div>{t('trans_details_payment_method')}</div>
                                <div>{transaction.payment_method}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>{t('trans_details_country')}</div>
                                <div>{transaction.country_code}</div>
                            </div>
                            {/*<div className="transaction-details-row">*/}
                            {/*    <div>{t('trans_details_method')}</div>*/}
                            {/*    <div>{transaction.method}</div>*/}
                            {/*</div>*/}
                            <div className="transaction-details-row margin-after">
                                <div>{t('trans_details_issuing_bank')}</div>
                                <div>{transaction.bank_name}</div>
                            </div>
                            <div className="transaction-details-row">
                                <div>Client IP</div>
                                <div>{transaction.client_ip}</div>
                            </div>
                        </div>}
            </div>
        </Modal.Body>
        <Modal.Footer>
            <div className="ui-modal-footer">
                <Button onClick={handleCloseTransactionDetails}
                        className="close-button">
                    Close
                </Button>
            </div>
        </Modal.Footer>

    </Modal>
)
}
export default TransactionDetailsModal