import Table from "@/*/component/ui/dynamic-table/Table.jsx";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { tableColumnsConfig } from "@pages/transactions/components/table-columns-config.jsx";
import canUserRefundTransactions from "@helper/can-user-refund-transaction.js";
import { useTableColumnsState } from "@/*/hooks/tableColumnsState.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import TableMobile from "@/*/component/ui/dynamic-table/TableMobile.jsx";
import RefundModal from "@pages/transactions/components/modals/refund-modal.jsx";
import TransactionDetailsModal from "@pages/transactions/components/modals/transaction-details-modal.jsx";
import { Pagination } from "@/*/component/table/pagination.jsx";
import { TransactionsConfig } from "@/*/config/transactions-config.js";
import { transactionAction } from "@actions/transactions.js";
import { createQueryString } from "@helper/query-formatter.js";
import { useDispatch, useSelector } from "react-redux";

const TransactionsTable = ({filters}) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();

    const storageTableKey = "transactions";
    const navigate = useNavigate();


    const canRefundTransactions = canUserRefundTransactions();

    const [showRefundModal, setShowRefundModal] = useState(false);
    const [refundId, setRefundId] = useState(null);
    const transactionRefund = async (e, id) => {
        e.stopPropagation();
        setRefundId(id);
        setShowRefundModal(true);
    };
    const initialColumns = tableColumnsConfig(t, canRefundTransactions, transactionRefund);
    const {tableColumns} = useTableColumnsState(storageTableKey, initialColumns);

    const [paginator, setCurrentPaginator] = useState({page: 1, limit: TransactionsConfig.DEFAULT_DISPLAY_ITEMS});
    const [isAdditional, setIsAdditional] = useState(false);


    const [showTransactionDetailsModal, setShowTransactionDetailsModal] = useState(false);
    const [selectedTransactionId, setSelectedTransactionId] = useState(null);

    const transactions = useSelector((state) => state.transactions.data);
    const loading = useSelector((state) => state.transactions.isLoading);
    const profileData = useSelector((state) => state.profile.profile);


    const handleShowTransactionDetails = (id) => {
        setSelectedTransactionId(id);
        setShowTransactionDetailsModal(true);
    };

    useEffect(() => {
        handleFilterApply(filters);
    }, [filters, paginator]);


    const handleFilterApply = (filter) => {
        dispatch(transactionAction(filter, paginator, isAdditional ? transactions.list : null));
        setIsAdditional(false);

        const queryString = createQueryString(filter);

        navigate({
            pathname: location.pathname,
            search: `?${queryString}`,
        });
    };


    return (
            <div className="position-relative">
                <div className="display-lg">
                    <Table columns={tableColumns}
                           onRowClick={(transaction) => handleShowTransactionDetails(transaction.id)}
                           emptyViewMessage={'No transactions data yet'}
                           data={transactions?.list}/>
                </div>
                <div className="display-sm">
                    <TableMobile columns={tableColumns}
                                 emptyViewMessage={'No transactions data yet'}
                                 data={transactions?.list}>
                        {(row) => (
                                <Link to={`/transaction/${row.id}`}>
                                    <Button type={ButtonTypeEnum.Secondary} className="w-100">
                                        {t('transaction_details_button')}
                                    </Button>
                                </Link>
                        )}
                    </TableMobile>
                </div>
                <Pagination
                        setCurrentPaginator={setCurrentPaginator}
                        totalCount={transactions.total_count}
                        paginator={paginator}
                        setIsAdditional={setIsAdditional}
                        maxPagesToShowInitial={TransactionsConfig.PAGES_TO_SHOW}
                />
                <TransactionDetailsModal
                        showTransactionDetailsModal={showTransactionDetailsModal}
                        handleCloseTransactionDetails={() => setShowTransactionDetailsModal(false)}
                        transactionId={selectedTransactionId}
                />
                <RefundModal showModal={showRefundModal}
                             handleClose={() => setShowRefundModal(false)}
                             refundId={refundId}
                />
                {loading &&
                        <Loader isOverlay={true} size={56}/>
                }
            </div>)

}
export default TransactionsTable;